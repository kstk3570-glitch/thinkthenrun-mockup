import tempfile
import unittest
from pathlib import Path
from engine import Settings
import backtest_store as store

class BacktestStoreTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.path = Path(self.temp.name) / "test.sqlite3"
        self.window = {"strategyReturn": 4, "strategyDrawdown": 2, "holdReturn": 3, "trades": 5}

    def test_history_roundtrip_and_summary(self):
        run_id = store.save_run(self.path, "history", "BTCUSDT", 0, 900000, Settings(), {"overall": self.window})
        record = store.read_run(self.path, run_id)
        self.assertEqual(record["settings"]["fast"], 7)
        self.assertEqual(record["result"]["overall"], self.window)
        self.assertEqual(store.list_runs(self.path)[0]["metrics"]["return"], 4)
        self.assertIsNone(store.read_run(self.path, "missing"))

    def test_walk_forward_summary(self):
        result = {"folds": [{"validation": self.window}, {"validation": {
            "strategyReturn": 2, "strategyDrawdown": 3, "holdReturn": 1, "trades": 2}}]}
        store.save_run(self.path, "walk-forward", "ETHUSDT", 0, 900000, Settings(), result)
        metrics = store.list_runs(self.path)[0]["metrics"]
        self.assertEqual(metrics, {"return": 3, "drawdown": 3, "hold": 2, "trades": 7})

    def test_invalid_result_not_saved(self):
        with self.assertRaises(ValueError):
            store.save_run(self.path, "history", "BTCUSDT", 0, 900000, Settings(), {"value": float("nan")})
        self.assertEqual(store.list_runs(self.path), [])

if __name__ == "__main__":
    unittest.main()
