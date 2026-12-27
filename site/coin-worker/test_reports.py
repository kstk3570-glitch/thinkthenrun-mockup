import csv
import io
import tempfile
import unittest
from pathlib import Path
from engine import Settings
from reports import initial_metrics, mark_equity, summary, read_report, csv_report
import paper_session

class ReportTest(unittest.TestCase):
    def test_drawdown_and_legacy_completeness(self):
        state = {"config": {"settings": {"initial": 1000}}, "cash": 1000,
                 "quantity": 0, "realized": 0, "events": [], "metrics": initial_metrics(1000)}
        mark_equity(state, 100, 1)
        state.update(cash=800, quantity=3)
        mark_equity(state, 100, 2)
        mark_equity(state, 50, 3)
        result = summary(state)
        self.assertEqual(result["equity"], 950)
        self.assertAlmostEqual(result["max_drawdown_pct"], 150/1100*100)
        self.assertTrue(result["complete"])
        del state["metrics"]
        self.assertFalse(summary(state)["complete"])
        mark_equity(state, 50, 4)
        self.assertFalse(summary(state)["complete"])

    def test_report_and_csv(self):
        candles = [dict(time=(i+1)*900000, open=c, close=c)
                   for i,c in enumerate([5,4,3,2,4,7,8,4,2,1])]
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "paper.sqlite3"
            meta = paper_session.create_session(path, "BTC/USDT", Settings(1000,25,2,3), 5, candles[3])
            paper_session.advance(path, meta, candles)
            report = read_report(path, meta["id"])
            self.assertEqual(report["trade_count"], 2)
            self.assertTrue(report["complete"])
            rows = list(csv.DictReader(io.StringIO(csv_report(report))))
            self.assertEqual(len(rows), 2)
            self.assertEqual(rows[0]["side"], "buy")
            self.assertTrue(rows[0]["time_utc"].endswith("+00:00"))
            self.assertIsNone(read_report(path, "missing"))

if __name__ == "__main__":
    unittest.main()
