import asyncio
import json
import sqlite3
import time
from contextlib import asynccontextmanager, closing
from dataclasses import asdict
from pathlib import Path
from urllib.request import urlopen
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from engine import Settings, Portfolio, step, INTERVAL
from risk import assess
from monitor import PollMonitor
import paper_session
import history
import backtest_store
from history_eval import evaluate_history
from walk_forward import candidates, walk_forward
import math

DB = Path(__file__).with_name("paper.sqlite3")

def load():
    with closing(sqlite3.connect(DB)) as db:
        db.execute("CREATE TABLE IF NOT EXISTS state (id INTEGER PRIMARY KEY, data TEXT NOT NULL)")
        row = db.execute("SELECT data FROM state WHERE id = 1").fetchone()
        db.commit()
    if row:
        data = json.loads(row[0])
        data.setdefault("risk_limit", 5.0)
        data.setdefault("risk", None)
        data.setdefault("events", [])
        data.setdefault("coordinator_session", None)
        return data
    return {"symbol": "BTCUSDT", "settings": asdict(Settings()), "portfolio": asdict(Portfolio(1000)),
            "running": False, "error": "", "last_price": None, "risk_limit": 5.0, "risk": None, "events": [], "coordinator_session": None}

def event(kind, message, timestamp=None):
    state["events"].insert(0, {"time": timestamp if timestamp is not None else int(time.time()*1000),
                              "kind": kind, "message": message})
    del state["events"][200:]

def mark_risk(p, timestamp, price):
    previous = state["risk"]
    current = assess(previous, timestamp, p.cash, p.quantity, price, state["risk_limit"])
    if current["blocked"] and (not previous or not previous["blocked"] or previous["day"] != current["day"]):
        event("risk", "일일 손실 한도 도달. 신규 매수를 차단합니다.", timestamp)
    state["risk"] = current
    return not current["blocked"]

def save(state):
    with closing(sqlite3.connect(DB)) as db:
        db.execute("INSERT OR REPLACE INTO state (id, data) VALUES (1, ?)", (json.dumps(state, allow_nan=False),))
        db.commit()

def candles_for(symbol):
    url = f"https://api.binance.com/api/v3/klines?symbol={symbol}&interval=15m&limit=500"
    with urlopen(url, timeout=15) as response:
        rows = json.load(response)
    now = int(time.time() * 1000)
    return [{"time": int(r[0]), "open": float(r[1]), "close": float(r[4])}
            for r in rows if int(r[6]) < now and float(r[1]) > 0 and float(r[4]) > 0]

state = None
lock = None
monitor = None
history_lock = None

async def poll():
    while True:
        monitor.begin(int(time.time()*1000))
        try:
            async with lock:
                symbol = state["symbol"]
            candles = await asyncio.to_thread(candles_for, symbol)
            async with lock:
                if not candles:
                    raise ValueError("empty market data")
                if symbol == state["symbol"] and candles:
                    if int(time.time() * 1000) - candles[-1]["time"] > 2 * INTERVAL:
                        raise ValueError("stale market data")
                    state["last_price"] = candles[-1]["close"]
                    state["error"] = ""
                    if state["running"]:
                        p = Portfolio(**state["portfolio"])
                        upcoming = [c for c in candles if c["time"] > p.last_time]
                        previous = p.last_time
                        if any(c["time"] - prev > INTERVAL for c, prev in
                               zip(upcoming, [previous] + [c["time"] for c in upcoming[:-1]])):
                            state["running"] = False
                            state["error"] = "Market data gap; stopped"
                            event("error", "시세 누락으로 작업을 중지했습니다.")
                        else:
                            for i, c in enumerate(candles):
                                if c["time"] > p.last_time:
                                    allow_buy = mark_risk(p, c["time"], c["open"])
                                    count = len(p.fills)
                                    step(p, candles, i, Settings(**state["settings"]), allow_buy=allow_buy)
                                    if len(p.fills) > count:
                                        event("fill", "모의 매수" if p.fills[0]["side"] == "buy" else "모의 매도", c["time"])
                                    mark_risk(p, c["time"] + INTERVAL - 1, c["close"])
                            state["portfolio"] = asdict(p)
                    session = state.get("coordinator_session")
                    if session and session["running"]:
                        try:
                            paper_session.advance(DB, session, candles)
                        except (ValueError, RuntimeError):
                            session.update(running=False, error="시세 누락 또는 미확인 주문으로 세션을 중지했습니다.")
                            event("coordinator", session["error"])
                    save(state)
                monitor.finish(int(time.time()*1000), candles[-1]["time"] if symbol == state["symbol"] else None)
        except Exception:
            monitor.finish(int(time.time()*1000), failed=True)
            async with lock:
                state["running"] = False
                session = state.get("coordinator_session")
                if session and session["running"]:
                    session.update(running=False, error="시세 조회 실패로 세션을 중지했습니다.")
                if state["error"] != "Market data unavailable; stopped":
                    event("error", "시세 조회 실패로 작업을 중지했습니다.")
                state["error"] = "Market data unavailable; stopped"
                save(state)
        await asyncio.sleep(20)

@asynccontextmanager
async def lifespan(app):
    global state, lock, monitor, history_lock
    lock = asyncio.Lock()
    history_lock = asyncio.Lock()
    monitor = PollMonitor(int(time.time()*1000))
    state = load()
    # A restart requires a new explicit start.
    if state["running"]:
        event("stop", "서버 재시작으로 모의매매를 중지했습니다.")
    state["running"] = False
    session = state.get("coordinator_session")
    if session and session["running"]:
        session.update(running=False, error="서버 재시작으로 세션을 중지했습니다.")
    save(state)
    task = asyncio.create_task(poll())
    yield
    task.cancel()
    try:
        await task
    except asyncio.CancelledError:
        pass

app = FastAPI(lifespan=lifespan)

class Configuration(BaseModel):
    symbol: str = "BTCUSDT"
    initial: float = 1000
    allocation: float = 25
    fast: int = 7
    slow: int = 25
    risk_limit: float = 5.0

@app.get("/state")
async def get_state():
    async with lock:
        return state.copy()

@app.post("/configure")
async def configure(config: Configuration):
    settings = Settings(config.initial, config.allocation, config.fast, config.slow)
    try:
        settings.validate()
    except ValueError as exc:
        raise HTTPException(422, str(exc)) from exc
    if not math.isfinite(config.risk_limit) or not 0 < config.risk_limit <= 100:
        raise HTTPException(422, "Risk limit must be in (0, 100]")
    if config.symbol not in ("BTCUSDT", "ETHUSDT"):
        raise HTTPException(422, "Unsupported symbol")
    async with lock:
        if state["running"] or (state.get("coordinator_session") or {}).get("running"):
            raise HTTPException(409, "Stop before configuring")
        state.update(symbol=config.symbol, settings=asdict(settings),
                     portfolio=asdict(Portfolio(settings.initial)), error="", last_price=None,
                     risk_limit=config.risk_limit, risk=None)
        event("configure", "설정 적용 및 모의 자산 초기화")
        save(state)
        return state.copy()

@app.post("/start")
async def start():
    # Fetch before starting so no historical signals are replayed.
    async with lock:
        symbol = state["symbol"]
        if (state.get("coordinator_session") or {}).get("running"):
            raise HTTPException(409, "Coordinator session is running")
        if state["running"]:
            return state.copy()
        try:
            candles = await asyncio.to_thread(candles_for, symbol)
        except Exception as exc:
            raise HTTPException(503, "Market data unavailable") from exc
        if not candles or len(candles) <= state["settings"]["slow"] + 1 or int(time.time()*1000) - candles[-1]["time"] > 2 * INTERVAL:
            raise HTTPException(503, "Insufficient or stale market data")
        state["portfolio"]["last_time"] = candles[-1]["time"]
        state.update(running=True, error="", last_price=candles[-1]["close"])
        mark_risk(Portfolio(**state["portfolio"]), int(time.time()*1000), candles[-1]["close"])
        event("start", "모의매매 시작")
        save(state)
        return state.copy()

@app.post("/stop")
async def stop():
    async with lock:
        state["running"] = False
        event("stop", "모의매매 중지")
        save(state)
        return state.copy()

class ScenarioRequest(BaseModel):
    scenario: str

@app.post("/simulation/run")
def run_simulation(request: ScenarioRequest):
    from demo_scenarios import run_scenario, SCENARIOS
    if request.scenario not in SCENARIOS:
        raise HTTPException(422, "Unknown scenario")
    return run_scenario(request.scenario)

@app.get("/monitor")
async def get_monitor():
    async with lock:
        from monitor import latest_stop
        session = state.get("coordinator_session") or {}
        running = state["running"] or session.get("running", False)
        view = monitor.view(int(time.time()*1000), running, state["error"])
        view["last_stop"] = latest_stop(state["events"])
        view["session_error"] = session.get("error", "")
        return view

@app.get("/coordinator/session")
async def coordinator_session():
    async with lock:
        return paper_session.session_view(DB, state.get("coordinator_session"))

@app.get("/coordinator/runs")
async def coordinator_runs():
    async with lock:
        return paper_session.list_runs(DB)

@app.post("/coordinator/start")
async def coordinator_start():
    async with lock:
        if state["running"] or (state.get("coordinator_session") or {}).get("running"):
            raise HTTPException(409, "A paper session is already running")
        try:
            candles = await asyncio.to_thread(candles_for, state["symbol"])
        except Exception as exc:
            raise HTTPException(503, "Market data unavailable") from exc
        settings = Settings(**state["settings"])
        if len(candles) <= settings.slow + 1 or int(time.time()*1000) - candles[-1]["time"] > 2 * INTERVAL:
            raise HTTPException(503, "Insufficient or stale market data")
        symbol = state["symbol"].replace("USDT", "/USDT")
        session = paper_session.create_session(DB, symbol, settings, state["risk_limit"], candles[-1])
        state["coordinator_session"] = session
        event("coordinator", "조정기 기반 모의 세션 시작")
        save(state)
        return paper_session.session_view(DB, session)

@app.post("/coordinator/stop")
async def coordinator_stop():
    async with lock:
        session = state.get("coordinator_session")
        if session and session["running"]:
            session["running"] = False
            event("coordinator", "조정기 기반 모의 세션 중지")
            save(state)
        return paper_session.session_view(DB, session)

@app.get("/coordinator/runs/{run_id}")
async def coordinator_report(run_id: str):
    from reports import read_report
    async with lock:
        report = read_report(DB, run_id)
        if report is None:
            raise HTTPException(404, "Session not found")
        return report

@app.get("/coordinator/runs/{run_id}/csv")
async def coordinator_csv(run_id: str):
    from fastapi.responses import Response
    from reports import read_report, csv_report
    import re
    if not re.fullmatch(r"[a-f0-9]{32}", run_id):
        raise HTTPException(404, "Session not found")
    async with lock:
        report = read_report(DB, run_id)
        if report is None:
            raise HTTPException(404, "Session not found")
        return Response(csv_report(report), media_type="text/csv",
                        headers={"Content-Disposition": f'attachment; filename="paper-{run_id}.csv"'})

class HistoryRequest(BaseModel):
    start: int
    end: int
    save: bool = False

@app.post("/backtest/history")
async def backtest_history(request: HistoryRequest):
    now = int(time.time()*1000)
    async with lock:
        symbol = state["symbol"]
        settings = Settings(**state["settings"])
    try:
        history.validate_range(request.start, request.end, now)
        if request.end - request.start <= (settings.slow + 1) * INTERVAL:
            raise ValueError("Evaluation range is too short")
        warmup = settings.slow + 1
        start = request.start - warmup * INTERVAL
        history.validate_range(start, request.end, now, warmup)
        async with history_lock:
            candles, cached = await asyncio.to_thread(history.history, DB, symbol, start, request.end,
                                                      warmup=warmup)
            result = await asyncio.to_thread(evaluate_history, candles, settings, warmup)
    except ValueError as exc:
        raise HTTPException(422, str(exc)) from exc
    except Exception as exc:
        raise HTTPException(503, "Historical market data unavailable") from exc
    return await finish_backtest(request, 'history', symbol, settings, result, cached)

@app.post("/backtest/walk-forward")
async def backtest_walk_forward(request: HistoryRequest):
    now = int(time.time()*1000)
    async with lock:
        symbol = state["symbol"]
        settings = Settings(**state["settings"])
    try:
        history.validate_range(request.start, request.end, now)
        warmup = max(p.slow for p in candidates(settings)) + 1
        start = request.start - warmup * INTERVAL
        history.validate_range(start, request.end, now, warmup)
        async with history_lock:
            candles, cached = await asyncio.to_thread(history.history, DB, symbol, start, request.end,
                                                      warmup=warmup)
        result = await asyncio.to_thread(walk_forward, candles, settings, warmup)
    except ValueError as exc:
        raise HTTPException(422, str(exc)) from exc
    except Exception as exc:
        raise HTTPException(503, "Historical market data unavailable") from exc
    return await finish_backtest(request, 'walk-forward', symbol, settings, result, cached)

async def finish_backtest(request, mode, symbol, settings, result, cached):
    saved_id = None
    save_error = False
    if request.save:
        try:
            saved_id = await asyncio.to_thread(backtest_store.save_run, DB, mode, symbol,
                                                request.start, request.end, settings, result)
        except (sqlite3.Error, ValueError):
            save_error = True
    return {**result, "cached": cached, "symbol": symbol, "saved_id": saved_id, "save_error": save_error}

@app.get("/backtest/runs")
async def backtest_runs():
    return await asyncio.to_thread(backtest_store.list_runs, DB)

@app.get("/backtest/runs/{run_id}")
async def backtest_run(run_id: str):
    record = await asyncio.to_thread(backtest_store.read_run, DB, run_id)
    if record is None:
        raise HTTPException(404, "Backtest not found")
    return record
