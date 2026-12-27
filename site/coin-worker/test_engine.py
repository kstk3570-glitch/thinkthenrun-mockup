import unittest
from engine import Settings, Portfolio, step

class EngineTest(unittest.TestCase):
    def test_cross_and_idempotence(self):
        settings = Settings(1000, 25, 2, 3)
        settings.validate()
        candles = [dict(time=(i+1)*900000, open=c, close=c)
                   for i, c in enumerate([5, 4, 3, 2, 4, 7, 8, 4, 2, 1])]
        portfolio = Portfolio(1000)
        for i in range(len(candles)):
            step(portfolio, candles, i, settings)
        self.assertEqual(len(portfolio.fills), 2)
        self.assertEqual(portfolio.fills[0]["side"], "sell")
        self.assertEqual(portfolio.quantity, 0)
        self.assertGreater(portfolio.fills[0]["fee"], 0)
        step(portfolio, candles, len(candles)-1, settings)
        self.assertEqual(len(portfolio.fills), 2)

    def test_invalid_settings(self):
        with self.assertRaises(ValueError):
            Settings(1000, 101, 2, 3).validate()

if __name__ == "__main__":
    unittest.main()
