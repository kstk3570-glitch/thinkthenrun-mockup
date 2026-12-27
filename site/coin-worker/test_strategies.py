import unittest
from engine import Settings, signal, Portfolio, step


def candles(prices):
    return [{"time": (i+1)*900000, "open": p, "close": p} for i, p in enumerate(prices)]


class StrategyTest(unittest.TestCase):
    def test_settings_validation(self):
        for name in ("sma", "ema", "rsi", "channel", "momentum"):
            Settings(1000, 25, 3, 10, name).validate()
        for settings in (Settings(strategy="unknown"), Settings(1000, 25, 14, 60, "rsi")):
            with self.assertRaises(ValueError):
                settings.validate()

    def test_signals_and_no_future_data(self):
        prices = candles([8, 7, 6, 5, 4, 6, 8, 10, 12, 9, 6, 3, 20])
        for name in ("sma", "ema", "rsi", "channel", "momentum"):
            settings = Settings(1000, 25, 2, 4 if name != "rsi" else 30, name)
            if name == "rsi":
                settings = Settings(1000, 25, 2, 30, name)
                data = candles(list(range(50, 20, -1)) + list(range(21, 51)))
            else:
                data = prices
            signals = [signal(data, i, settings) for i in range(len(data))]
            self.assertIn("buy", signals, name)
            self.assertIn("sell", signals, name)
            for i in range(len(data)):
                self.assertEqual(signals[i], signal(data[:i+1], i, settings))

    def test_next_bar_execution(self):
        data = candles([3, 4, 5, 6, 7, 8])
        p = Portfolio(1000)
        settings = Settings(1000, 25, 2, 3, "channel")
        for i in range(len(data)):
            step(p, data, i, settings)
        self.assertEqual(len(p.fills), 1)
        self.assertEqual(p.fills[0]["time"], data[4]["time"])


if __name__ == "__main__":
    unittest.main()
