from risk import assess
from engine import INTERVAL
from reports import mark_equity

# Only initialize a newly created offline run. No historical orders are replayed.
def prime(run, candle):
    from contextlib import closing
    import sqlite3
    with closing(sqlite3.connect(run.path)) as db:
        db.execute("BEGIN IMMEDIATE")
        state = run._read(db)
        if state["last_time"] or state["active"] or state["events"]:
            raise ValueError("Run already initialized")
        state["last_time"] = candle["time"]
        state["risk"] = assess(None, candle["time"] + INTERVAL - 1, state["cash"],
                               state["quantity"], candle["close"], run.limit)
        mark_equity(state, candle["close"], candle["time"] + INTERVAL - 1)
        run._save(db, state)
        return state
