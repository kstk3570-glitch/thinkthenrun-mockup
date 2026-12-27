import unittest
from engine import Settings, Portfolio, step
from risk import assess

class RiskTest(unittest.TestCase):
    def test_breach_latches_until_next_utc_day(self):
        day = 1735689600000
        risk = assess(None, day, 100, 1, 100, 5)
        self.assertEqual(risk["opening_equity"], 200)
        risk = assess(risk, day + 1000, 100, 1, 90, 5)
        self.assertTrue(risk["blocked"])
        risk = assess(risk, day + 2000, 100, 1, 110, 5)
        self.assertTrue(risk["blocked"])
        risk = assess(risk, day + 86400000, 100, 1, 110, 5)
        self.assertFalse(risk["blocked"])

    def test_blocked_buy_allows_sell(self):
        candles = [dict(time=(i+1)*900000, open=c, close=c)
                   for i, c in enumerate([5, 4, 3, 2, 4, 7, 8, 4, 2, 1])]
        settings = Settings(1000, 25, 2, 3)
        portfolio = Portfolio(1000)
        for i in range(len(candles)):
            step(portfolio, candles, i, settings, allow_buy=False)
        self.assertEqual(portfolio.fills, [])
        portfolio = Portfolio(750, quantity=1, cost=250)
        for i in range(len(candles)):
            step(portfolio, candles, i, settings, allow_buy=False)
        self.assertEqual(portfolio.fills[0]["side"], "sell")

if __name__ == "__main__":
    unittest.main()
