import tempfile
import unittest
from pathlib import Path
from engine import INTERVAL, Settings
from history import history, validate_range, DAY
from history_eval import evaluate_history

def rows(start, end):
    return [[t, "100", "0", "0", str(100 + (t//INTERVAL)%10), "0", t+INTERVAL-1]
            for t in range(start, end, INTERVAL)]

class HistoryTest(unittest.TestCase):
    def test_pages_cache_and_warmup(self):
        calls = []
        def fetch(symbol, start, end):
            calls.append(start)
            return rows(start, min(end, start+1000*INTERVAL))
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "cache.sqlite3"
            end = 1100*INTERVAL
            data, cached = history(path, "BTCUSDT", 0, end, fetch, now=end)
            self.assertFalse(cached)
            self.assertEqual(len(data), 1100)
            self.assertEqual(calls, [0, 1000*INTERVAL])
            _, cached = history(path, "BTCUSDT", 0, end, fetch, now=end)
            self.assertTrue(cached)
            self.assertEqual(len(calls), 2)
            result = evaluate_history(data, Settings(1000,25,2,3), 4)
            self.assertEqual(result["overall"]["bars"], 1096)
            self.assertEqual(result["training"]["bars"] + result["validation"]["bars"], 1096)

    def test_invalid_ranges_and_gaps(self):
        with self.assertRaises(ValueError):
            validate_range(0, 91*DAY, 100*DAY)
        with self.assertRaises(ValueError):
            validate_range(1, INTERVAL, INTERVAL)
        with self.assertRaises(ValueError):
            validate_range(0, 2*INTERVAL, INTERVAL)
        def broken(symbol, start, end):
            return rows(start+INTERVAL, end)
        with tempfile.TemporaryDirectory() as folder:
            with self.assertRaises(ValueError):
                history(Path(folder)/"cache.sqlite3", "BTCUSDT", 0, 10*INTERVAL, broken, now=10*INTERVAL)

    def test_training_has_no_future_dependency(self):
        data = [{"time": i*INTERVAL, "open": 100+i%5, "close": 100+i%5} for i in range(40)]
        settings = Settings(1000,25,2,3)
        first = evaluate_history(data, settings, 4)
        split = 4 + first["training"]["bars"]
        changed = [dict(c, close=999, open=999) if i >= split else c for i,c in enumerate(data)]
        self.assertEqual(first["training"], evaluate_history(changed, settings, 4)["training"])

if __name__ == "__main__":
    unittest.main()
