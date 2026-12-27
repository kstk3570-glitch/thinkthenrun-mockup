import tempfile
import unittest
from pathlib import Path
from observe_paper import init_tables, store_candles, observe, now_ms
from engine import INTERVAL

class ObservationTest(unittest.TestCase):
    def test_candle_revisions_are_reported(self):
        with tempfile.TemporaryDirectory() as folder:
            db = Path(folder) / "test.sqlite3"
            init_tables(db)
            store_candles(db, [{"time": 0, "open": 10, "close": 11}])
            store_candles(db, [{"time": 0, "open": 10, "close": 11}])
            with self.assertRaises(ValueError):
                store_candles(db, [{"time": 0, "open": 10, "close": 12}])

    def test_short_local_observation(self):
        def fake(symbol):
            end = now_ms() // INTERVAL * INTERVAL
            return [{"time": t, "open": 100.0, "close": 100.0} for t in range(end-500*INTERVAL, end, INTERVAL)]
        with tempfile.TemporaryDirectory() as folder:
            report = observe(Path(folder), hours=0.0001, poll_seconds=1, fetch=fake)
            self.assertEqual(report["status"], "completed")
            self.assertGreaterEqual(report["polls"], 2)
            self.assertEqual(report["failed_polls"], 0)
            self.assertTrue((Path(folder)/"report.json").is_file())
