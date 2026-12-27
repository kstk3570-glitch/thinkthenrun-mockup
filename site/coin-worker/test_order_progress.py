import tempfile
import unittest
from pathlib import Path
from order_progress import normalize_order
from order_journal import OrderJournal

class ProgressTest(unittest.TestCase):
    def test_lifecycle(self):
        opened = normalize_order({"status": "open", "filled": 0}, "2")
        partial = normalize_order({"status": "open", "filled": 1, "average": 100}, "2", opened)
        self.assertEqual(partial["phase"], "partial")
        self.assertFalse(partial["can_continue"])
        filled = normalize_order({"status": "closed", "filled": 2, "average": 101}, "2", partial)
        self.assertEqual(filled["phase"], "filled")
        self.assertTrue(filled["can_continue"])
        with self.assertRaises(ValueError):
            normalize_order({"status": "open", "filled": 1}, "2", filled)

    def test_ack_and_cancel_are_not_full_fills(self):
        self.assertEqual(normalize_order({"status": "closed"}, 2)["phase"], "unknown")
        canceled = normalize_order({"status": "canceled", "filled": 1}, 2)
        self.assertEqual(canceled["phase"], "canceled")
        self.assertFalse(canceled["can_continue"])
        self.assertFalse(normalize_order({"status": "closed", "filled": 2}, 2)["can_continue"])

    def test_inconsistent_updates_require_review(self):
        class Adapter:
            def market_order(self, *args):
                return {"status": "open", "filled": 1, "amount": 2}
            def find_order(self, *args):
                return {"status": "open", "filled": 0, "amount": 2}
        with tempfile.TemporaryDirectory() as folder:
            journal = OrderJournal(Path(folder) / "orders.sqlite3", Adapter())
            journal.submit("BTC/USDT", "buy", 2, "id-1")
            self.assertEqual(journal.progress("id-1")["phase"], "partial")
            journal.reconcile("id-1")
            self.assertEqual(journal.progress("id-1")["phase"], "review")
            journal.reconcile("id-1")
            self.assertFalse(journal.progress("id-1")["can_continue"])

if __name__ == "__main__":
    unittest.main()
