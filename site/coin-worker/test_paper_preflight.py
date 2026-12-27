import unittest
from dataclasses import asdict
from engine import Settings, INTERVAL
from paper_preflight import checks

class PreflightTests(unittest.TestCase):
    def setUp(self):
        self.state = {"symbol": "BTCUSDT", "settings": asdict(Settings(1000, 25, 2, 3)),
                      "risk_limit": 5, "running": False, "coordinator_session": None}
        self.candles = [{"time": i*INTERVAL, "open": 100, "close": 101} for i in range(10)]
        self.now = 10*INTERVAL

    def test_ready_and_active(self):
        self.assertTrue(checks(self.state, self.candles, self.now)["ready"])
        self.state["coordinator_session"] = {"running": True}
        result = checks(self.state, self.candles, self.now)
        self.assertFalse(result["ready"])
        self.assertFalse(result["checks"][0]["ok"])

    def test_missing_stale_and_unavailable(self):
        self.assertFalse(checks(self.state, self.candles[:3], self.now)["ready"])
        self.assertFalse(checks(self.state, self.candles, self.now + 2*INTERVAL)["ready"])
        self.assertFalse(checks(self.state, self.candles[:4]+self.candles[5:], self.now)["ready"])
        self.assertFalse(checks(self.state, [], self.now, False)["ready"])

    def test_invalid_config_and_price(self):
        self.state["risk_limit"] = 0
        self.assertFalse(checks(self.state, self.candles, self.now)["ready"])
        self.state["risk_limit"] = 5
        self.candles[4]["close"] = float("nan")
        self.assertFalse(checks(self.state, self.candles, self.now)["ready"])
