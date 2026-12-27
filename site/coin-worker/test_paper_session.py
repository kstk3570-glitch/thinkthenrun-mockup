import tempfile
import unittest
from pathlib import Path
from engine import Settings
import paper_session

class PaperSessionTest(unittest.TestCase):
    def test_prime_advance_restart_and_history(self):
        candles = [dict(time=(i+1)*900000, open=c, close=c)
                   for i, c in enumerate([5, 4, 3, 2, 4, 7, 8, 4, 2, 1])]
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "paper.sqlite3"
            meta = paper_session.create_session(path, "BTC/USDT", Settings(1000, 25, 2, 3), 5, candles[3])
            view = paper_session.session_view(path, meta)
            self.assertEqual(view["portfolio"]["events"], [])
            self.assertEqual(view["portfolio"]["last_time"], candles[3]["time"])
            result = paper_session.advance(path, meta, candles)
            self.assertEqual(len(result["events"]), 2)
            again = paper_session.advance(path, meta, candles)
            self.assertEqual(result, again)
            second = paper_session.create_session(path, "ETH/USDT", Settings(), 5, candles[-1])
            self.assertNotEqual(meta["id"], second["id"])
            self.assertEqual(len(paper_session.list_runs(path)), 2)
            self.assertEqual(len(paper_session.session_view(path, meta)["portfolio"]["events"]), 2)

    def test_missing_data_stops(self):
        candles = [dict(time=(i+1)*900000, open=100, close=100) for i in range(6)]
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "paper.sqlite3"
            meta = paper_session.create_session(path, "BTC/USDT", Settings(1000, 25, 2, 3), 5, candles[2])
            with self.assertRaises(ValueError):
                paper_session.advance(path, meta, candles[:3] + candles[4:])

if __name__ == "__main__":
    unittest.main()
