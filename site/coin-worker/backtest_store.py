"""Append-only storage for completed local backtests."""
import json
import sqlite3
import time
import uuid
from contextlib import closing
from dataclasses import asdict
from engine import FEE, SLIPPAGE

def connect(path):
    db = sqlite3.connect(path, timeout=15)
    db.execute("""CREATE TABLE IF NOT EXISTS backtest_runs (
        id TEXT PRIMARY KEY, created INTEGER NOT NULL, data TEXT NOT NULL)""")
    db.commit()
    return db

def save_run(path, mode, symbol, start, end, settings, result):
    if mode not in ("history", "walk-forward"):
        raise ValueError("Unsupported backtest mode")
    record = {"id": uuid.uuid4().hex, "created": int(time.time()*1000), "mode": mode,
              "symbol": symbol, "start": start, "end": end, "settings": asdict(settings),
              "costs": {"fee": FEE, "slippage": SLIPPAGE}, "version": 1, "result": result}
    data = json.dumps(record, allow_nan=False, separators=(",", ":"))
    with closing(connect(path)) as db:
        db.execute("INSERT INTO backtest_runs VALUES (?, ?, ?)", (record["id"], record["created"], data))
        db.commit()
    return record["id"]

def summary(record):
    result = record["result"]
    if record["mode"] == "history":
        window = result["overall"]
        metrics = {"return": window["strategyReturn"], "drawdown": window["strategyDrawdown"],
                   "hold": window["holdReturn"], "trades": window["trades"]}
    else:
        windows = [fold["validation"] for fold in result["folds"]]
        metrics = {"return": sum(w["strategyReturn"] for w in windows)/len(windows),
                   "drawdown": max(w["strategyDrawdown"] for w in windows),
                   "hold": sum(w["holdReturn"] for w in windows)/len(windows),
                   "trades": sum(w["trades"] for w in windows)}
    return {k: record[k] for k in ("id", "created", "mode", "symbol", "start", "end", "settings", "costs")} | {"metrics": metrics}

def list_runs(path, limit=50):
    with closing(connect(path)) as db:
        rows = db.execute("SELECT data FROM backtest_runs ORDER BY created DESC, rowid DESC LIMIT ?",
                          (max(1, min(100, limit)),)).fetchall()
    return [summary(json.loads(row[0])) for row in rows]

def read_run(path, run_id):
    with closing(connect(path)) as db:
        row = db.execute("SELECT data FROM backtest_runs WHERE id=?", (run_id,)).fetchone()
    return json.loads(row[0]) if row else None
