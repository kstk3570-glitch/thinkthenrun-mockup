import unittest
from testnet import TestnetOrders

class FakeExchange:
    def __init__(self, config):
        self.sandbox = False
        self.orders = []
    def set_sandbox_mode(self, enabled):
        self.sandbox = enabled
    def load_markets(self):
        assert self.sandbox
    def amount_to_precision(self, symbol, amount):
        return amount
    def create_order(self, *args):
        assert self.sandbox
        self.orders.append(args)
        return {"id": "test"}
    def fetch_order(self, *args):
        return {"id": "test", "args": args}

class TestnetTest(unittest.TestCase):
    def test_sandbox_and_validation(self):
        adapter = TestnetOrders("example", "example", FakeExchange)
        self.assertTrue(adapter.exchange.sandbox)
        with self.assertRaises(ValueError):
            adapter.market_order("BTC/USDT", "buy", -1, "example")
        self.assertEqual(adapter.market_order("BTC/USDT", "buy", 0.01, "example")["id"], "test")
        self.assertEqual(len(adapter.exchange.orders), 1)

if __name__ == "__main__":
    unittest.main()
