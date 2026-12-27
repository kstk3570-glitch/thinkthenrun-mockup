"""Synthetic multi-day paper-session exercise. Uses temporary SQLite only."""
import argparse
import json
import math
import tempfile
from pathlib import Path
from engine import Settings, INTERVAL
import paper_session
from reports import summary

def exercise(days=30, gap_at=None):
    if not 1 <= days <= 90:
        raise ValueError("days must be between 1 and 90")
    warmup = 32
    count = days * 96
    start = 1577836800000
    candles = []
    for i in range(warmup + count):
        price = 100 + 5*math.sin(i/12) + 2*math.sin(i/41)
        candles.append({"time": start+i*INTERVAL, "open": price, "close": price})
    with tempfile.TemporaryDirectory() as folder:
        path = Path(folder) / "exercise.sqlite3"
        meta = paper_session.create_session(path, "BTC/USDT", Settings(1000, 25, 3, 9), 5, candles[warmup-1])
        duplicates = 0
        stopped = False
        for i in range(warmup, len(candles)):
            if i == gap_at:
                continue
            window = candles[max(0, i-499):i+1]
            if gap_at is not None and i > gap_at:
                window = [c for c in window if c["time"] != candles[gap_at]["time"]]
            try:
                state = paper_session.advance(path, meta, window)
            except ValueError:
                if gap_at is None or i != gap_at+1:
                    raise
                stopped = True
                break
            if i % 96 == 0:
                repeated = paper_session.advance(path, meta, window)
                if repeated != state:
                    raise AssertionError("Duplicate candle changed state")
                duplicates += 1
        run = paper_session.open_run(path, meta)
        state = run.state()
        if state["active"] or state["cash"] < 0 or state["quantity"] < 0:
            raise AssertionError("Invalid final paper state")
        return {"days": days, "processed_through": state["last_time"], "duplicate_checks": duplicates,
                "gap_stopped": stopped, "trades": len(state["events"]), **summary(state)}

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--days", type=int, default=30)
    parser.add_argument("--gap", action="store_true")
    args = parser.parse_args()
    print(json.dumps(exercise(args.days, 100 if args.gap else None), indent=2))
