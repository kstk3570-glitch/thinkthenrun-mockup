"""Paper-session performance marks and reports."""
import csv
import io
import json
import sqlite3
from contextlib import closing
from datetime import datetime, timezone

def initial_metrics(initial):
    return {"peak_equity": initial, "max_drawdown_pct": 0.0, "last_price": None,
            "as_of": None, "complete": True}

def mark_equity(state, price, timestamp):
    metrics = state.get("metrics")
    if metrics is None:
        metrics = initial_metrics(state["config"]["settings"]["initial"])
        metrics["complete"] = False
    equity = state["cash"] + state["quantity"] * price
    peak = max(metrics["peak_equity"], equity)
    metrics.update(peak_equity=peak, last_price=price, as_of=timestamp,
                   max_drawdown_pct=max(metrics["max_drawdown_pct"], (peak-equity)/peak*100 if peak else 0))
    state["metrics"] = metrics

def summary(state):
    initial = state["config"]["settings"]["initial"]
    metrics = state.get("metrics") or {}
    price = metrics.get("last_price")
    equity = state["cash"] + state["quantity"] * price if price is not None else (
        state["cash"] if not state["quantity"] else None)
    return {"equity": equity, "return_pct": (equity/initial-1)*100 if equity is not None else None,
            "max_drawdown_pct": metrics.get("max_drawdown_pct"),
            "as_of": metrics.get("as_of"), "complete": metrics.get("complete", False),
            "realized": state.get("realized", 0), "trade_count": len(state["events"])}

def read_report(path, run_id):
    with closing(sqlite3.connect(path)) as db:
        exists = db.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='runs'").fetchone()
        row = db.execute("SELECT data FROM runs WHERE id=?", (run_id,)).fetchone() if exists else None
    if not row:
        return None
    state = json.loads(row[0])
    return {"id": run_id, "config": state["config"], "cash": state["cash"],
            "quantity": state["quantity"], **summary(state), "events": state["events"]}

def csv_report(report):
    output = io.StringIO(newline="")
    writer = csv.writer(output)
    writer.writerow(["session_id", "time_utc", "side", "quantity", "price_usdt", "fee_usdt", "realized_usdt", "outcome"])
    for event in report["events"]:
        timestamp = event.get("time")
        if timestamp is None:
            try:
                timestamp = int(event["id"].rsplit("-", 2)[1])
            except (KeyError, ValueError, IndexError):
                timestamp = None
        date = datetime.fromtimestamp(timestamp/1000, timezone.utc).isoformat() if timestamp is not None else ""
        writer.writerow([report["id"], date, event["side"], event["filled"], event["price"],
                         event["fee"], event.get("realized", ""), event.get("outcome", "")])
    return output.getvalue()
