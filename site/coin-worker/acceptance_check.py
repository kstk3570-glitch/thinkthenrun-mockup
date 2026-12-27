"""Offline HTTP acceptance exercise. Uses a temporary database and synthetic candles."""
import argparse
import asyncio
import json
import math
import socket
import tempfile
import time
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.request import Request, urlopen

import uvicorn
import app as application
from engine import INTERVAL
from session_exercise import exercise

def candle_series(start, end):
    return [{"time": t, "open": 100 + 5*math.sin(t/INTERVAL/12),
             "close": 100 + 5*math.sin((t/INTERVAL+1)/12)}
            for t in range(start, end, INTERVAL)]

def recent(symbol):
    end = int(time.time()*1000)//INTERVAL*INTERVAL
    return candle_series(end-500*INTERVAL, end)

def historical(path, symbol, start, end, warmup=0):
    return candle_series(start, end), True

def http(base, path, payload=None):
    body = None if payload is None else json.dumps(payload).encode()
    req = Request(base + path, data=body, headers={"Content-Type": "application/json"},
                  method="GET" if body is None else "POST")
    try:
        with urlopen(req, timeout=60) as response:
            return json.load(response)
    except HTTPError as exc:
        raise RuntimeError(f"HTTP {exc.code} for {path}") from exc

@asynccontextmanager
async def server():
    sock = socket.socket()
    sock.bind(("127.0.0.1", 0))
    sock.listen(128)
    port = sock.getsockname()[1]
    instance = uvicorn.Server(uvicorn.Config(application.app, log_level="error", lifespan="on"))
    task = asyncio.create_task(instance.serve(sockets=[sock]))
    try:
        for _ in range(300):
            if instance.started:
                break
            if task.done():
                await task
                raise RuntimeError("Server did not start")
            await asyncio.sleep(.05)
        else:
            raise TimeoutError("Server startup timed out")
        yield f"http://127.0.0.1:{port}"
    finally:
        instance.should_exit = True
        await asyncio.wait_for(task, 15)
        sock.close()

async def run(checks):
    def passed(name):
        checks.append({"name": name, "status": "passed"})
    async def call(base, path, payload=None):
        return await asyncio.to_thread(http, base, path, payload)

    with tempfile.TemporaryDirectory() as folder:
        with patch.object(application, "DB", Path(folder)/"acceptance.sqlite3"), \
             patch.object(application, "candles_for", recent), \
             patch.object(application.history, "history", historical):
            async with server() as base:
                state = await call(base, "/state")
                assert not state["running"]
                preflight = await call(base, "/coordinator/preflight")
                assert preflight["ready"]
                passed("paper_preflight")
                session = await call(base, "/coordinator/start", {})
                assert session["running"]
                stopped = await call(base, "/coordinator/stop", {})
                assert not stopped["running"]
                report = await call(base, "/coordinator/runs/" + session["id"])
                assert report["id"] == session["id"]
                passed("paper_start_stop_report")
                end = int(time.time()*1000)//INTERVAL*INTERVAL
                payload = {"start": end-5*86400000, "end": end, "save": True}
                for mode in ("history", "walk-forward"):
                    evaluated = await call(base, "/backtest/" + mode, payload)
                    parent_id = evaluated["saved_id"]
                    assert parent_id and not evaluated["save_error"]
                    repeated = await call(base, "/backtest/runs/" + parent_id + "/repeat", {})
                    detail = await call(base, "/backtest/runs/" + repeated["saved_id"])
                    assert detail["parent_id"] == parent_id and detail["mode"] == mode
                    assert json.loads(json.dumps(detail))["settings"] == state["settings"]
                passed("backtest_save_repeat_json")
                active = await call(base, "/coordinator/start", {})
                assert active["running"]
            async with server() as base:
                recovered = await call(base, "/coordinator/session")
                assert recovered["id"] == active["id"] and not recovered["running"] and recovered["error"]
                passed("restart_stops_session")
    gap = await asyncio.to_thread(exercise, 2, 100)
    assert gap["gap_stopped"] and gap["duplicate_checks"] > 0
    passed("missing_and_duplicate_candles")
    return checks

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parents[1]/"docs"/"coin-trading-acceptance-latest.json")
    parser.add_argument("--browser-verified", action="store_true", help="Record separately completed browser verification")
    args = parser.parse_args()
    report = {"created_utc": datetime.now(timezone.utc).isoformat(), "scope": "synthetic_local_http",
              "browser_visual_e2e": "verified_separately" if args.browser_verified else "not_run", "checks": [], "status": "failed"}
    try:
        asyncio.run(run(report["checks"]))
        report["status"] = "passed"
    except Exception as exc:
        report["error"] = f"{type(exc).__name__}: {exc}"
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return 0 if report["status"] == "passed" else 1

if __name__ == "__main__":
    raise SystemExit(main())
