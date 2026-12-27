"""Observe a local paper session against public closed candles. No exchange orders."""
import argparse
import json
import math
import sqlite3
import time
from contextlib import closing
from datetime import datetime, timezone
from pathlib import Path

from engine import Settings, INTERVAL
from history import public_page
from history_eval import evaluate_history
import paper_session
from reports import summary

def utc(ms):
    return datetime.fromtimestamp(ms / 1000, timezone.utc).isoformat()

def now_ms():
    return int(time.time() * 1000)

def public_candles(symbol):
    end = now_ms() // INTERVAL * INTERVAL
    start = end - 500 * INTERVAL
    rows = public_page(symbol, start, end)
    candles = []
    for row in rows:
        t, o, c, close = int(row[0]), float(row[1]), float(row[4]), int(row[6])
        if t < start or t >= end or close >= end or not all(math.isfinite(x) and x > 0 for x in (o, c)):
            raise ValueError("Invalid public candle")
        candles.append({"time": t, "open": o, "close": c})
    if len(candles) != 500 or any(c["time"] != start+i*INTERVAL for i,c in enumerate(candles)):
        raise ValueError("Incomplete public candles")
    return candles

def save_json(path, data):
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=2, allow_nan=False) + "\n", encoding="utf-8")
    temp.replace(path)

def init_tables(db):
    with closing(sqlite3.connect(db)) as conn:
        conn.execute("CREATE TABLE IF NOT EXISTS observation_candles (time INTEGER PRIMARY KEY, open REAL, close REAL)")
        conn.execute("""CREATE TABLE IF NOT EXISTS observation_polls (
            time INTEGER PRIMARY KEY, ok INTEGER, duration_ms INTEGER, candle_time INTEGER, error TEXT)""")
        conn.commit()

def record_poll(db, timestamp, ok, duration, candle_time=None, error=""):
    with closing(sqlite3.connect(db)) as conn:
        conn.execute("INSERT OR REPLACE INTO observation_polls VALUES (?,?,?,?,?)",
                     (timestamp, int(ok), duration, candle_time, error[:300]))
        conn.commit()

def store_candles(db, candles):
    with closing(sqlite3.connect(db)) as conn:
        for c in candles:
            previous = conn.execute("SELECT open, close FROM observation_candles WHERE time=?", (c["time"],)).fetchone()
            if previous and previous != (c["open"], c["close"]):
                raise ValueError("Previously observed candle changed")
            conn.execute("INSERT OR IGNORE INTO observation_candles VALUES (?,?,?)",
                         (c["time"], c["open"], c["close"]))
        conn.commit()

def build_report(folder, meta, status, error=""):
    db = folder / "observation.sqlite3"
    with closing(sqlite3.connect(db)) as conn:
        polls, failures, first_poll, last_poll = conn.execute(
            "SELECT COUNT(*), COALESCE(SUM(1-ok),0), MIN(time), MAX(time) FROM observation_polls").fetchone()
        rows = conn.execute("SELECT time, open, close FROM observation_candles ORDER BY time").fetchall()
        poll_times = [r[0] for r in conn.execute("SELECT time FROM observation_polls ORDER BY time")]
    max_gap = max(((b-a)/1000 for a,b in zip(poll_times, poll_times[1:])), default=0)
    report = {"status": status, "error": error, "source": "Binance public spot candles",
              "execution": "local simulated orders only", "symbol": meta["symbol"],
              "started_utc": utc(meta["started"]), "deadline_utc": utc(meta["deadline"]),
              "reported_utc": utc(now_ms()), "settings": meta["settings"], "daily_limit_pct": meta["daily_limit"],
              "polls": polls, "failed_polls": failures, "restarts": meta.get("restarts", 0),
              "max_poll_gap_seconds": max_gap, "target_hours": (meta["deadline"]-meta["started"])/3600000,
              "quality_warnings": [],
              "first_poll_utc": utc(first_poll) if first_poll else None,
              "last_poll_utc": utc(last_poll) if last_poll else None,
              "last_success_utc": utc(meta["last_success"]) if meta.get("last_success") else None,
              "paper": None, "backtest": None}
    if failures:
        report["quality_warnings"].append("Public data polling failed at least once")
    if max_gap > 2 * meta.get("poll_seconds", 60):
        report["quality_warnings"].append("Polling was interrupted")
    if meta.get("restarts"):
        report["quality_warnings"].append("Observer was restarted")
    if meta.get("session"):
        state = paper_session.open_run(db, meta["session"]).state()
        report["paper"] = {**summary(state), "realized": state["realized"],
                           "last_candle_utc": utc(state["last_time"]) if state["last_time"] else None,
                           "active_order": bool(state["active"])}
        candles = [{"time": t, "open": o, "close": c} for t,o,c in rows]
        first = next((i for i,c in enumerate(candles) if c["time"] > meta["prime_time"]), len(candles))
        try:
            if any(b["time"]-a["time"] != INTERVAL for a,b in zip(candles, candles[1:])):
                raise ValueError("Observed candle history has gaps")
            if first < len(candles):
                result = evaluate_history(candles, Settings(**meta["settings"]), first)
                report["backtest"] = result
                report["comparison"] = {
                    "paper_minus_backtest_return_pp": report["paper"]["return_pct"] - result["overall"]["strategyReturn"],
                    "note": "Paper applies daily loss limits; backtest does not. Results may differ."
                }
        except ValueError as exc:
            report["backtest_error"] = str(exc)
    return report

def observe(folder, hours=24, poll_seconds=60, resume=False, fetch=public_candles):
    folder.mkdir(parents=True, exist_ok=True)
    meta_path = folder / "progress.json"
    db = folder / "observation.sqlite3"
    if resume:
        if not meta_path.is_file() or not db.is_file():
            raise ValueError("Observation files missing")
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        if meta.get("status") == "completed":
            raise ValueError("Observation already completed")
        meta["restarts"] = meta.get("restarts", 0) + 1
    else:
        if meta_path.exists() or db.exists():
            raise ValueError("Observation directory already used")
        start = now_ms()
        meta = {"started": start, "deadline": start + int(hours*3600000), "symbol": "BTCUSDT",
                "settings": {"initial": 1000, "allocation": 25, "fast": 7, "slow": 25},
                "daily_limit": 5, "restarts": 0, "session": None}
    init_tables(db)
    meta["status"] = "running"
    meta["poll_seconds"] = poll_seconds
    save_json(meta_path, meta)
    failures = 0
    status, error = "failed", ""
    try:
        while True:
            begin = now_ms()
            try:
                candles = fetch(meta["symbol"])
                candles = [c for c in candles if c["time"] + INTERVAL <= meta["deadline"]]
                if not candles:
                    raise ValueError("No candles in observation range")
                store_candles(db, candles)
                if meta["session"] is None:
                    meta["session"] = paper_session.create_session(db, "BTC/USDT", Settings(**meta["settings"]),
                                                                  meta["daily_limit"], candles[-1])
                    meta["prime_time"] = candles[-1]["time"]
                else:
                    state = paper_session.advance(db, meta["session"], candles)
                    if state["active"]:
                        raise ValueError("Unresolved simulated order")
                finished = now_ms()
                meta["last_success"] = finished
                record_poll(db, begin, True, finished-begin, candles[-1]["time"])
                failures = 0
                save_json(meta_path, meta)
                if finished >= meta["deadline"]:
                    status = "completed"
                    break
            except Exception as exc:
                failures += 1
                error = f"{type(exc).__name__}: {exc}"
                record_poll(db, begin, False, now_ms()-begin, error=error)
                save_json(meta_path, meta)
                if failures >= 5 or now_ms() >= meta["deadline"]:
                    status = "failed"
                    break
            delay = min(poll_seconds, max(0, (meta["deadline"]-now_ms())/1000))
            time.sleep(delay)
    except KeyboardInterrupt:
        status, error = "interrupted", "Interrupted by operator"
    finally:
        meta["status"] = status
        save_json(meta_path, meta)
        report = build_report(folder, meta, status, error if status != "completed" else "")
        save_json(folder/"report.json", report)
    return report

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--hours", type=float, default=24)
    parser.add_argument("--poll-seconds", type=float, default=60)
    parser.add_argument("--output-dir", type=Path)
    parser.add_argument("--resume", type=Path)
    args = parser.parse_args()
    if not 0 < args.hours <= 168 or not 1 <= args.poll_seconds <= 900:
        parser.error("hours must be (0,168] and poll-seconds must be [1,900]")
    folder = args.resume or args.output_dir or Path(__file__).with_name("observations") / datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
    report = observe(folder, args.hours, args.poll_seconds, bool(args.resume))
    print(json.dumps(report, ensure_ascii=False, indent=2), flush=True)
    return 0 if report["status"] == "completed" else 1

if __name__ == "__main__":
    raise SystemExit(main())
