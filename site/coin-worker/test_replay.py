import tempfile
import unittest
from pathlib import Path
from engine import Settings
from order_journal import OrderJournal
from replay import SimulatedExchange, replay

class ReplayTest(unittest.TestCase):
    def test_strategy_to_journal(self):
        candles = [dict(time=(i+1)*900000, open=c, close=c)
                   for i, c in enumerate([5, 4, 3, 2, 4, 7, 8, 4, 2, 1])]
        with tempfile.TemporaryDirectory() as folder:
            exchange = SimulatedExchange(1)
            journal = OrderJournal(Path(folder) / "replay.sqlite3", exchange)
            result = replay(candles, Settings(1000, 25, 2, 3), journal, exchange)
            self.assertEqual(len(exchange.orders), 2)
            self.assertEqual(result["quantity"], 0)
            self.assertGreater(result["cash"], 0)
            self.assertEqual(replay(candles, Settings(1000, 25, 2, 3), journal, exchange), result)

    def test_rejects_missing_candles_and_non_simulated_exchange(self):
        candles = [dict(time=900000, open=1, close=1), dict(time=2700000, open=1, close=1)]
        with tempfile.TemporaryDirectory() as folder:
            exchange = SimulatedExchange(1)
            journal = OrderJournal(Path(folder) / "replay.sqlite3", exchange)
            with self.assertRaises(ValueError):
                replay(candles, Settings(), journal, exchange)
            with self.assertRaises(ValueError):
                replay([], Settings(), journal, object())
            self.assertEqual(exchange.orders, {})

    def test_unknown_outcome_stops(self):
        class UncertainExchange(SimulatedExchange):
            def market_order(self, *args):
                raise TimeoutError()
        candles = [dict(time=(i+1)*900000, open=c, close=c)
                   for i, c in enumerate([5, 4, 3, 2, 4, 7, 8])]
        with tempfile.TemporaryDirectory() as folder:
            exchange = UncertainExchange(1)
            journal = OrderJournal(Path(folder) / "replay.sqlite3", exchange)
            with self.assertRaises(TimeoutError):
                replay(candles, Settings(1000, 25, 2, 3), journal, exchange)
            with self.assertRaises(RuntimeError):
                replay(candles, Settings(1000, 25, 2, 3), journal, exchange)

if __name__ == "__main__":
    unittest.main()
