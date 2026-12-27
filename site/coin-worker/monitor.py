"""Runtime health for the local paper-trading poll loop."""
from engine import INTERVAL

def latest_stop(events):
    return next((e for e in events if e.get('kind') in ('stop', 'error')), None)

class PollMonitor:
    def __init__(self, now_ms):
        self.started = now_ms
        self.in_flight = None
        self.last_poll = None
        self.last_success = None
        self.last_candle = None
        self.duration_ms = None
        self.failures = 0
        self.total_polls = 0
        self.last_failure = None

    def begin(self, now_ms):
        self.in_flight = now_ms

    def finish(self, now_ms, candle_time=None, failed=False):
        self.duration_ms = max(0, now_ms - self.in_flight) if self.in_flight is not None else None
        self.in_flight = None
        self.last_poll = now_ms
        self.total_polls += 1
        if failed:
            self.failures += 1
            self.last_failure = now_ms
        else:
            self.failures = 0
            self.last_success = now_ms
            self.last_candle = candle_time

    def view(self, now_ms, running, worker_error):
        reference = self.last_poll if self.last_poll is not None else self.started
        stale = now_ms - reference > 65000 or (
            self.in_flight is not None and now_ms - self.in_flight > 65000)
        status = ("stale" if stale else "error" if self.failures else
                  "starting" if self.last_poll is None else "ok")
        return {"status": status, "running": running, "worker_error": worker_error,
                "started": self.started, "last_poll": self.last_poll,
                "last_success": self.last_success, "last_failure": self.last_failure,
                "duration_ms": self.duration_ms, "consecutive_failures": self.failures,
                "total_polls": self.total_polls, "in_flight": self.in_flight is not None,
                "candle_age_seconds": max(0, (now_ms - self.last_candle - INTERVAL) // 1000)
                    if self.last_candle is not None else None}
