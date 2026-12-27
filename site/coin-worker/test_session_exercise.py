import unittest
from session_exercise import exercise

class SessionExerciseTest(unittest.TestCase):
    def test_multiday_repeatable(self):
        a = exercise(2)
        self.assertEqual(a, exercise(2))
        self.assertGreater(a["trades"], 0)
        self.assertGreater(a["duplicate_checks"], 0)
        self.assertFalse(a["gap_stopped"])

    def test_missing_candle_stops(self):
        result = exercise(2, gap_at=100)
        self.assertTrue(result["gap_stopped"])
