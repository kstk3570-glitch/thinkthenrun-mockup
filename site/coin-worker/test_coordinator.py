import tempfile
import unittest
from pathlib import Path
from coordinator import OfflineCoordinator
from engine import Settings
from order_journal import OrderJournal
from replay import SimulatedExchange

def candles():
    return [dict(time=(i+1)*900000, open=c, close=c)
            for i, c in enumerate([5, 4, 3, 2, 4, 7, 8, 4, 2, 1])]

class DelayedExchange(SimulatedExchange):
    def __init__(self):
        super().__init__(1)
        self.full = {}
        self.calls = 0
    def market_order(self, symbol, side, amount, client_id):
        self.calls += 1
        result = super().market_order(symbol, side, amount, client_id)
        if self.calls == 1:
            self.full[client_id] = result
            return {"status": "open", "filled": amount / 2, "average": result["average"]}
        return result
    def find_order(self, symbol, client_id):
        return self.full[client_id]

class CoordinatorTest(unittest.TestCase):
    def test_partial_blocks_then_reconciles_once(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "run.sqlite3"
            exchange = DelayedExchange()
            journal = OrderJournal(path, exchange)
            settings = Settings(1000, 25, 2, 3)
            run = OfflineCoordinator(path, journal, exchange, "run1", settings)
            data = candles()
            for i in range(1, len(data)):
                state = run.on_candle(data, i)
                if state["active"]:
                    break
            active = state["active"]["id"]
            self.assertEqual(state["quantity"], 0)
            self.assertEqual(journal.progress(active)["phase"], "partial")
            self.assertIsNotNone(run.on_candle(data, i+1)["active"])
            self.assertEqual(exchange.calls, 1)
            journal.reconcile(active)
            restarted = OfflineCoordinator(path, journal, exchange, "run1", settings)
            state = restarted.apply_confirmed()
            self.assertGreater(state["quantity"], 0)
            self.assertIsNone(state["active"])
            self.assertEqual(restarted.apply_confirmed()["quantity"], state["quantity"])
            for j in range(i+1, len(data)):
                state = restarted.on_candle(data, j)
            self.assertEqual(state["quantity"], 0)
            self.assertEqual(exchange.calls, 2)

    def test_canceled_partial_buy_and_sell_settle_once(self):
        class CanceledExchange(SimulatedExchange):
            def market_order(self, symbol, side, amount, client_id):
                result = super().market_order(symbol, side, amount, client_id)
                result.update(status="canceled", filled=amount / 2, fee=result["fee"] / 2)
                return result
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "run.sqlite3"
            exchange = CanceledExchange(1)
            journal = OrderJournal(path, exchange)
            run = OfflineCoordinator(path, journal, exchange, "cancel", Settings(1000, 25, 2, 3))
            data = candles()
            for i in range(len(data)):
                state = run.on_candle(data, i)
                if state["active"]:
                    client_id = state["active"]["id"]
                    self.assertIsNotNone(run.apply_confirmed()["active"])
                    state = run.settle_terminal(client_id)
                    self.assertIsNone(state["active"])
                    self.assertEqual(run.settle_terminal(client_id), state)
            self.assertEqual(len(state["events"]), 2)
            self.assertGreater(state["quantity"], 0)
            self.assertGreater(state["cost"], 0)
            self.assertLess(state["realized"], 0)

    def test_zero_fill_rejection_releases_intent(self):
        class RejectedExchange(SimulatedExchange):
            def market_order(self, *args):
                return {"status": "rejected", "filled": 0}
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "run.sqlite3"
            exchange = RejectedExchange(1)
            journal = OrderJournal(path, exchange)
            run = OfflineCoordinator(path, journal, exchange, "reject", Settings(1000, 25, 2, 3))
            data = candles()
            for i in range(len(data)):
                state = run.on_candle(data, i)
                if state["active"]:
                    break
            state = run.settle_terminal(state["active"]["id"])
            self.assertIsNone(state["active"])
            self.assertEqual(state["cash"], 1000)
            self.assertEqual(state["quantity"], 0)
            self.assertEqual(state["events"][0]["filled"], 0)

    def test_missing_fee_keeps_terminal_order_blocked(self):
        class IncompleteExchange(SimulatedExchange):
            def market_order(self, symbol, side, amount, client_id):
                return {"status": "canceled", "filled": amount / 2, "average": self.price}
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "run.sqlite3"
            exchange = IncompleteExchange(1)
            journal = OrderJournal(path, exchange)
            run = OfflineCoordinator(path, journal, exchange, "missing", Settings(1000, 25, 2, 3))
            data = candles()
            for i in range(len(data)):
                state = run.on_candle(data, i)
                if state["active"]:
                    break
            with self.assertRaises(ValueError):
                run.settle_terminal(state["active"]["id"])
            self.assertIsNotNone(run.state()["active"])
            self.assertEqual(run.state()["quantity"], 0)

    def test_timeout_blocks_after_restart(self):
        class TimeoutExchange(SimulatedExchange):
            def __init__(self):
                super().__init__(1)
                self.calls = 0
            def market_order(self, *args):
                self.calls += 1
                raise TimeoutError("unknown")
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "run.sqlite3"
            exchange = TimeoutExchange()
            journal = OrderJournal(path, exchange)
            settings = Settings(1000, 25, 2, 3)
            run = OfflineCoordinator(path, journal, exchange, "timeout", settings)
            data = candles()
            for i in range(len(data)):
                state = run.on_candle(data, i)
                if state["active"]:
                    break
            self.assertEqual(journal.get(state["active"]["id"])["status"], "unknown")
            restarted = OfflineCoordinator(path, journal, exchange, "timeout", settings)
            self.assertIsNotNone(restarted.apply_confirmed()["active"])
            self.assertIsNotNone(restarted.on_candle(data, i+1)["active"])
            self.assertEqual(exchange.calls, 1)

    def test_gap_and_configuration_change_rejected(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "run.sqlite3"
            exchange = SimulatedExchange(1)
            journal = OrderJournal(path, exchange)
            run = OfflineCoordinator(path, journal, exchange, "run2", Settings(1000, 25, 2, 3))
            data = candles()
            run.on_candle(data, 1)
            with self.assertRaises(ValueError):
                run.on_candle(data, 3)
            with self.assertRaises(ValueError):
                OfflineCoordinator(path, journal, exchange, "run2", Settings())

if __name__ == "__main__":
    unittest.main()
