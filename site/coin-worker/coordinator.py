"""Persistent offline coordinator. Only simulated exchanges are accepted."""
import json
import math
import sqlite3
from contextlib import closing
from dataclasses import asdict
from engine import Settings, signal, FEE, SLIPPAGE, INTERVAL
from replay import SimulatedExchange
from risk import assess
from reports import initial_metrics, mark_equity

class OfflineCoordinator:
    def __init__(self, path, journal, exchange, run_id, settings, symbol="BTC/USDT", daily_limit=5):
        if not isinstance(exchange, SimulatedExchange) or journal.adapter is not exchange:
            raise ValueError("A simulated exchange and its journal are required")
        settings.validate()
        if symbol not in ("BTC/USDT", "ETH/USDT") or not run_id or not math.isfinite(daily_limit) or not 0 < daily_limit <= 100:
            raise ValueError("Invalid run configuration")
        self.path, self.journal, self.exchange = path, journal, exchange
        self.run_id, self.settings, self.symbol, self.limit = run_id, settings, symbol, daily_limit
        self.config = {"settings": asdict(settings), "symbol": symbol, "daily_limit": daily_limit}
        with closing(sqlite3.connect(path)) as db:
            db.execute("CREATE TABLE IF NOT EXISTS runs (id TEXT PRIMARY KEY, data TEXT NOT NULL)")
            db.execute("BEGIN IMMEDIATE")
            row = db.execute("SELECT data FROM runs WHERE id=?", (run_id,)).fetchone()
            if row:
                if json.loads(row[0])["config"] != self.config:
                    raise ValueError("Run configuration cannot change")
            else:
                state = {"config": self.config, "cash": settings.initial, "quantity": 0.0,
                         "cost": 0.0, "realized": 0.0, "last_time": 0, "active": None, "risk": None, "events": [],
                         "metrics": initial_metrics(settings.initial)}
                db.execute("INSERT INTO runs VALUES (?, ?)", (run_id, json.dumps(state)))
            db.commit()

    def _read(self, db):
        state = json.loads(db.execute("SELECT data FROM runs WHERE id=?", (self.run_id,)).fetchone()[0])
        if "cost" not in state:
            cost = qty = realized = 0.0
            for entry in state["events"]:
                filled, price, fee = entry["filled"], entry["price"], entry["fee"]
                if entry["side"] == "buy":
                    cost += filled * price + fee
                    qty += filled
                elif qty > 0:
                    released = cost * min(1, filled / qty)
                    realized += filled * price - fee - released
                    cost -= released
                    qty = max(0, qty - filled)
            state["cost"], state["realized"] = cost, realized
        return state

    def _save(self, db, state):
        db.execute("UPDATE runs SET data=? WHERE id=?", (json.dumps(state, allow_nan=False), self.run_id))
        db.commit()

    def state(self):
        with closing(sqlite3.connect(self.path)) as db:
            return self._read(db)

    def on_candle(self, candles, index):
        if not 0 <= index < len(candles):
            raise ValueError("Invalid candle index")
        start = max(0, index - self.settings.slow - 1)
        for j in range(start, index + 1):
            item = candles[j]
            if not all(math.isfinite(item[k]) and item[k] > 0 for k in ("open", "close")):
                raise ValueError("Invalid candle price")
            if j > start and item["time"] - candles[j-1]["time"] != INTERVAL:
                raise ValueError("Missing candle in signal input")
        candle = candles[index]
        with closing(sqlite3.connect(self.path)) as db:
            db.execute("BEGIN IMMEDIATE")
            state = self._read(db)
            if state["active"] or candle["time"] <= state["last_time"]:
                return state
            if state["last_time"] and candle["time"] - state["last_time"] != INTERVAL:
                raise ValueError("Missing candle; run stopped")
            if index and candle["time"] - candles[index-1]["time"] != INTERVAL:
                raise ValueError("Missing candle in signal input")
            risk = assess(state["risk"], candle["time"], state["cash"], state["quantity"], candle["open"], self.limit)
            state["risk"], state["last_time"] = risk, candle["time"]
            side = signal(candles, index-1, self.settings) if index else None
            if side == "buy" and not risk["blocked"] and state["quantity"] == 0:
                price = candle["open"] * (1 + SLIPPAGE)
                amount = min(state["cash"], self.settings.initial * self.settings.allocation / 100) / (price * (1 + FEE))
            elif side == "sell" and state["quantity"] > 0:
                amount = state["quantity"]
            else:
                amount = 0
            if amount <= 0:
                state["risk"] = assess(risk, candle["time"] + INTERVAL - 1, state["cash"], state["quantity"], candle["close"], self.limit)
                mark_equity(state, candle["close"], candle["time"] + INTERVAL - 1)
                self._save(db, state)
                return state
            client_id = f"{self.run_id}-{candle['time']}-{side}"
            state["active"] = {"id": client_id, "side": side, "amount": amount, "time": candle["time"],
                               "close": candle["close"]}
            self._save(db, state)
        # The intent is durable before submission. A failure leaves the run blocked.
        self.exchange.price = candle["open"]
        try:
            self.journal.submit(self.symbol, side, amount, client_id)
        except Exception:
            return self.state()
        return self.apply_confirmed()

    def apply_confirmed(self):
        return self._settle()

    def settle_terminal(self, client_id):
        """Explicitly settle a canceled/rejected simulated order once."""
        if not client_id:
            raise ValueError("Order ID required")
        return self._settle(terminal_id=client_id)

    def _settle(self, terminal_id=None):
        with closing(sqlite3.connect(self.path)) as db:
            db.execute("BEGIN IMMEDIATE")
            state = self._read(db)
            active = state["active"]
            if terminal_id and (not active or active["id"] != terminal_id):
                if any(e["id"] == terminal_id for e in state["events"]):
                    return state
                raise ValueError("Order does not match active intent")
            if not active:
                return state
            record, progress = self.journal.snapshot(active["id"])
            if not record or record["status"] != "acknowledged" or not progress:
                return state
            if terminal_id:
                if not progress.get("settleable") or progress["phase"] not in ("canceled", "rejected"):
                    return state
            elif not progress["can_continue"]:
                return state
            result = json.loads(record["result"])
            try:
                filled = float(result["filled"])
                price = float(result["average"]) if filled else 0.0
                fee = float(result["fee"]) if filled else float(result.get("fee") or 0)
            except (KeyError, TypeError, ValueError):
                raise ValueError("Incomplete simulated fill details") from None
            if not all(math.isfinite(n) and n >= 0 for n in (filled, price, fee)) or (filled and price <= 0):
                raise ValueError("Invalid simulated fill")
            if not math.isclose(filled, float(progress["filled"]), rel_tol=1e-12, abs_tol=1e-12):
                raise ValueError("Cumulative fill mismatch")
            if filled > active["amount"] + 1e-12 or (not filled and fee):
                raise ValueError("Invalid fill quantity or fee")
            realized = 0.0
            if filled and active["side"] == "buy":
                cost = filled * price + fee
                if cost > state["cash"] + 1e-9:
                    raise ValueError("Fill exceeds available cash")
                state["cash"] = max(0, state["cash"] - cost)
                state["quantity"] += filled
                state["cost"] += cost
            elif filled:
                if state["quantity"] <= 0 or filled > state["quantity"] + 1e-12 or fee > filled * price:
                    raise ValueError("Fill exceeds position or proceeds")
                released = state["cost"] * min(1, filled / state["quantity"])
                realized = filled * price - fee - released
                state["cash"] += filled * price - fee
                state["quantity"] = max(0, state["quantity"] - filled)
                state["cost"] = max(0, state["cost"] - released)
                state["realized"] += realized
            state["risk"] = assess(state["risk"], active["time"] + INTERVAL - 1,
                                   state["cash"], state["quantity"], active["close"], self.limit)
            mark_equity(state, active["close"], active["time"] + INTERVAL - 1)
            state["events"].append({"id": active["id"], "time": active["time"], "side": active["side"], "filled": filled,
                                    "price": price, "fee": fee, "realized": realized,
                                    "outcome": progress["phase"]})
            state["active"] = None
            self._save(db, state)
            return state
