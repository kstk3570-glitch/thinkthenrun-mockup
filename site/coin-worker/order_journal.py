"""Durable order journal for the Spot Testnet adapter."""
import json
import sqlite3
from contextlib import closing
from order_progress import normalize_order

class OrderJournal:
    def __init__(self, path, adapter):
        self.path = path
        self.adapter = adapter
        with closing(sqlite3.connect(path)) as db:
            db.execute("""CREATE TABLE IF NOT EXISTS orders (
                client_id TEXT PRIMARY KEY, symbol TEXT NOT NULL, side TEXT NOT NULL,
                amount TEXT NOT NULL, status TEXT NOT NULL, result TEXT)""")
            db.execute("""CREATE TABLE IF NOT EXISTS order_progress (
                client_id TEXT PRIMARY KEY, data TEXT NOT NULL)""")
            db.commit()

    def progress(self, client_id):
        with closing(sqlite3.connect(self.path)) as db:
            row = db.execute("SELECT data FROM order_progress WHERE client_id=?", (client_id,)).fetchone()
        return json.loads(row[0]) if row else None

    def snapshot(self, client_id):
        with closing(sqlite3.connect(self.path)) as db:
            row = db.execute("""SELECT o.status, o.result, p.data FROM orders o
                LEFT JOIN order_progress p ON p.client_id=o.client_id WHERE o.client_id=?""",
                             (client_id,)).fetchone()
        if not row:
            return None, None
        return {"status": row[0], "result": row[1]}, json.loads(row[2]) if row[2] else None

    def get(self, client_id):
        with closing(sqlite3.connect(self.path)) as db:
            row = db.execute("SELECT symbol, side, amount, status, result FROM orders WHERE client_id=?",
                             (client_id,)).fetchone()
        if not row:
            return None
        return dict(zip(("symbol", "side", "amount", "status", "result"), row))

    def submit(self, symbol, side, amount, client_id):
        # A committed record precedes the external call. Existing IDs never resubmit.
        with closing(sqlite3.connect(self.path)) as db:
            try:
                db.execute("INSERT INTO orders VALUES (?, ?, ?, ?, 'pending', NULL)",
                           (client_id, symbol, side, str(amount)))
                db.commit()
            except sqlite3.IntegrityError:
                existing = self.get(client_id)
                if not existing or (existing["symbol"], existing["side"], existing["amount"]) != (symbol, side, str(amount)):
                    raise ValueError("Client ID already belongs to a different order")
                return existing
        try:
            result = self.adapter.market_order(symbol, side, amount, client_id)
        except Exception:
            self._update(client_id, "unknown", None)
            raise
        self._update(client_id, "acknowledged", result)
        return self.get(client_id)

    def _update(self, client_id, status, result):
        with closing(sqlite3.connect(self.path)) as db:
            db.execute("BEGIN IMMEDIATE")
            row = db.execute("SELECT amount FROM orders WHERE client_id=?", (client_id,)).fetchone()
            if not row:
                raise KeyError(client_id)
            prior = db.execute("SELECT data FROM order_progress WHERE client_id=?", (client_id,)).fetchone()
            previous = json.loads(prior[0]) if prior else None
            if result is not None:
                try:
                    if previous and previous.get("phase") == "review":
                        progress = previous
                    elif isinstance(result, dict) and result.get("clientOrderId") not in (None, client_id):
                        raise ValueError("Client order ID mismatch")
                    else:
                        progress = normalize_order(result, row[0], previous)
                except ValueError as exc:
                    progress = {"phase": "review", "can_continue": False, "reason": str(exc),
                                "previous": previous}
                db.execute("INSERT OR REPLACE INTO order_progress VALUES (?, ?)",
                           (client_id, json.dumps(progress)))
            db.execute("UPDATE orders SET status=?, result=? WHERE client_id=?",
                       (status, json.dumps(result, default=str), client_id))
            db.commit()

    def reconcile(self, client_id):
        order = self.get(client_id)
        if not order:
            raise KeyError(client_id)
        result = self.adapter.find_order(order["symbol"], client_id)
        self._update(client_id, "acknowledged", result)
        return self.get(client_id)
