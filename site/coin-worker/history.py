"""Bounded public 15-minute candle history for local backtests."""
import json
import math
import sqlite3
import time
from contextlib import closing
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import urlopen
from engine import INTERVAL

DAY = 86_400_000
MAX_DAYS = 90

def validate_range(start, end, now, warmup=0):
    if type(start) is not int or type(end) is not int or start < 0 or start % INTERVAL or end % INTERVAL:
        raise ValueError("Time range must align to 15-minute UTC candles")
    if type(warmup) is not int or not 0 <= warmup <= 301:
        raise ValueError("Invalid warmup")
    if end <= start or end - start > MAX_DAYS * DAY + warmup * INTERVAL or end > now // INTERVAL * INTERVAL:
        raise ValueError("Range must be within the last closed candles and at most 90 days")

def public_page(symbol, start, end):
    query = urlencode({"symbol": symbol, "interval": "15m", "startTime": start,
                       "endTime": end - 1, "limit": 1000})
    for attempt in range(3):
        try:
            with urlopen("https://api.binance.com/api/v3/klines?" + query, timeout=15) as response:
                return json.load(response)
        except HTTPError as exc:
            if exc.code != 429 or attempt == 2:
                raise
            try:
                delay = max(1, int(exc.headers.get("Retry-After", "2")))
            except ValueError:
                delay = 2
            if delay > 10:
                raise ValueError("Market data rate limit; retry later") from exc
            time.sleep(delay)

def history(path, symbol, start, end, fetch=public_page, now=None, warmup=0):
    if symbol not in ("BTCUSDT", "ETHUSDT"):
        raise ValueError("Unsupported symbol")
    validate_range(start, end, int(time.time()*1000) if now is None else now, warmup)
    with closing(sqlite3.connect(path)) as db:
        db.execute("""CREATE TABLE IF NOT EXISTS market_candles (
            symbol TEXT NOT NULL, time INTEGER NOT NULL, open REAL NOT NULL, close REAL NOT NULL,
            PRIMARY KEY(symbol, time))""")
        db.commit()
        rows = db.execute("SELECT time, open, close FROM market_candles WHERE symbol=? AND time>=? AND time<? ORDER BY time",
                          (symbol, start, end)).fetchall()
    if len(rows) == (end-start)//INTERVAL and all(r[0] == start+i*INTERVAL for i,r in enumerate(rows)):
        return [{"time": t, "open": o, "close": c} for t,o,c in rows], True
    cursor, collected = start, []
    while cursor < end:
        page = fetch(symbol, cursor, end)
        if not isinstance(page, list) or not page:
            raise ValueError("Missing historical candles")
        for row in page:
            if not isinstance(row, list) or len(row) < 7:
                raise ValueError("Invalid historical candle")
            t, o, c, close_time = int(row[0]), float(row[1]), float(row[4]), int(row[6])
            if t >= end:
                break
            if t != cursor or close_time >= end or not all(math.isfinite(v) and v > 0 for v in (o,c)):
                raise ValueError("Missing or invalid historical candle")
            collected.append({"time": t, "open": o, "close": c})
            cursor += INTERVAL
        if cursor == start or (collected and collected[-1]["time"] != cursor - INTERVAL):
            raise ValueError("Historical pagination did not advance")
        if page and int(page[-1][0]) < cursor - INTERVAL:
            raise ValueError("Historical pagination did not advance")
        # A malformed page containing only out-of-range rows cannot advance.
        if cursor < end and int(page[-1][0]) >= end:
            raise ValueError("Incomplete historical range")
    with closing(sqlite3.connect(path)) as db:
        db.executemany("INSERT OR REPLACE INTO market_candles VALUES (?, ?, ?, ?)",
                       [(symbol, c["time"], c["open"], c["close"]) for c in collected])
        db.commit()
    return collected, False
