import tempfile
import unittest
from pathlib import Path
from order_journal import OrderJournal

class Adapter:
    def __init__(self):
        self.calls = 0
    def market_order(self, *args):
        self.calls += 1
        raise TimeoutError("unknown outcome")
    def find_order(self, symbol, client_id):
        return {"id": client_id, "status": "closed"}

class JournalTest(unittest.TestCase):
    def test_unknown_never_resubmitted(self):
        with tempfile.TemporaryDirectory() as folder:
            adapter = Adapter()
            journal = OrderJournal(Path(folder) / "orders.sqlite3", adapter)
            with self.assertRaises(TimeoutError):
                journal.submit("BTC/USDT", "buy", 0.01, "test-1")
            self.assertEqual(journal.get("test-1")["status"], "unknown")
            journal.submit("BTC/USDT", "buy", 0.01, "test-1")
            self.assertEqual(adapter.calls, 1)
            self.assertEqual(journal.reconcile("test-1")["status"], "acknowledged")

if __name__ == "__main__":
    unittest.main()
