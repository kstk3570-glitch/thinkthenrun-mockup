import unittest
from mt5_report import parse_report, markdown, number

class Mt5ReportTests(unittest.TestCase):
    def test_report_fields_and_cautions(self):
        html = """<table><tr><td>Initial Deposit:</td><td><b>1,000.00</b></td></tr>
        <tr><td>Total Net Profit:</td><td>125.50</td></tr>
        <tr><td>Total Trades:</td><td>12</td></tr>
        <tr><td>History Quality:</td><td>85%</td></tr></table>"""
        result = parse_report(html)
        self.assertEqual(result["순이익"], "125.50")
        output = markdown("test.htm", result)
        self.assertIn("12.6%", output)
        self.assertIn("90%", output)
        self.assertIn("판단을 보류", output)

    def test_unknown_values_are_not_invented(self):
        result = parse_report("<table><td>Unknown</td><td>10</td></table>")
        self.assertIsNone(result["순이익"])
        self.assertIsNone(number("1.234,56"))
        self.assertNotIn("최종 잔고:", markdown("empty.htm", result))
