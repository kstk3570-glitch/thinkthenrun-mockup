import unittest
from monitor import PollMonitor, latest_stop

class MonitorTest(unittest.TestCase):
    def test_latest_stop(self):
        events = [{"kind": "fill"}, {"kind": "error", "time": 1, "message": "stopped"}]
        self.assertEqual(latest_stop(events)["message"], "stopped")
        self.assertIsNone(latest_stop([]))

    def test_failure_recovery_and_candle_age(self):
        monitor = PollMonitor(1000000)
        self.assertEqual(monitor.view(1000000, False, "")["status"], "starting")
        monitor.begin(1000000)
        monitor.finish(1000250, candle_time=100000)
        view = monitor.view(1000250, True, "")
        self.assertEqual(view["status"], "ok")
        self.assertEqual(view["duration_ms"], 250)
        self.assertEqual(view["candle_age_seconds"], 0)
        monitor.begin(1020000)
        monitor.finish(1020500, failed=True)
        self.assertEqual(monitor.view(1020500, False, "failed")["consecutive_failures"], 1)
        monitor.begin(1040000)
        monitor.finish(1040010, candle_time=100000)
        self.assertEqual(monitor.view(1040010, False, "")["status"], "ok")
        self.assertEqual(monitor.view(1040010, False, "")["consecutive_failures"], 0)

    def test_stale_poll_and_in_flight(self):
        monitor = PollMonitor(0)
        self.assertEqual(monitor.view(65001, False, "")["status"], "stale")
        monitor.begin(100)
        self.assertEqual(monitor.view(65101, True, "")["status"], "stale")

if __name__ == "__main__":
    unittest.main()
