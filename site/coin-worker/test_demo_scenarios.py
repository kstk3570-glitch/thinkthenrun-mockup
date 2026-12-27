import json
import unittest
from pathlib import Path
from demo_scenarios import all_scenarios, run_scenario

class ScenarioTest(unittest.TestCase):
    def test_scenarios_and_static_report(self):
        reports = all_scenarios()
        self.assertEqual(set(reports), {"normal", "partial", "canceled", "timeout"})
        self.assertTrue(reports["timeout"]["blocked"])
        self.assertEqual(reports["timeout"]["events"], [])
        self.assertIn("partial", [s["phase"] for s in reports["partial"]["steps"]])
        self.assertIn("canceled", [s["phase"] for s in reports["canceled"]["steps"]])
        for name in ("normal", "partial", "canceled"):
            self.assertFalse(reports[name]["blocked"])
            self.assertEqual(len(reports[name]["events"]), 2)
        path = Path(__file__).resolve().parents[1] / "public" / "trading-demo.json"
        self.assertEqual(json.loads(path.read_text(encoding="utf-8")), reports)

    def test_unknown_scenario(self):
        with self.assertRaises(ValueError):
            run_scenario("live")

if __name__ == "__main__":
    unittest.main()
