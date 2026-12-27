"""Persistent local paper sessions. No exchange credentials or live orders."""
import sqlite3
import uuid
from contextlib import closing
from dataclasses import asdict
from coordinator import OfflineCoordinator
from engine import Settings
from order_journal import OrderJournal
from replay import SimulatedExchange
from session import prime
from reports import summary

def open_run(path, meta):
    exchange = SimulatedExchange(1)
    journal = OrderJournal(path, exchange)
    return OfflineCoordinator(path, journal, exchange, meta["id"],
        Settings(**meta["settings"]), meta["symbol"], meta["daily_limit"])

def create_session(path, symbol, settings, daily_limit, latest):
    meta = {"id": uuid.uuid4().hex, "symbol": symbol, "settings": asdict(settings),
            "daily_limit": daily_limit, "running": True, "error": ""}
    run = open_run(path, meta)
    prime(run, latest)
    return meta

def advance(path, meta, candles):
    run = open_run(path, meta)
    state = run.state()
    if state["active"]:
        raise ValueError("Unresolved simulated order")
    for index, candle in enumerate(candles):
        if candle["time"] > state["last_time"]:
            state = run.on_candle(candles, index)
            if state["active"]:
                raise ValueError("Unresolved simulated order")
    return state

def session_view(path, meta):
    if not meta:
        return None
    state = open_run(path, meta).state()
    return {**meta, "portfolio": {key: state[key] for key in
            ("cash", "quantity", "cost", "realized", "last_time", "risk", "active", "events")}}

def list_runs(path):
    import json
    with closing(sqlite3.connect(path)) as db:
        exists = db.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='runs'").fetchone()
        if not exists:
            return []
        rows = db.execute("SELECT id, data FROM runs ORDER BY rowid DESC LIMIT 50").fetchall()
    return [{"id": id_, "config": (s := json.loads(data))["config"], "last_time": s["last_time"],
             "cash": s["cash"], "quantity": s["quantity"], **summary(s)}
            for id_, data in rows]
