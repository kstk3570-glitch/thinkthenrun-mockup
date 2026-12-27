"""Read-only checks for starting a local paper session."""
import math
from engine import INTERVAL, Settings

def checks(state, candles, now, market_available=True):
    result = []
    def add(code, ok, message):
        result.append({"code": code, "ok": bool(ok), "message": message})
    active = state["running"] or (state.get("coordinator_session") or {}).get("running", False)
    add("idle", not active, "다른 모의 작업이 실행 중입니다." if active else "다른 모의 작업이 중지되어 있습니다.")
    try:
        settings = Settings(**state["settings"])
        settings.validate()
        valid = state["symbol"] in ("BTCUSDT", "ETHUSDT") and math.isfinite(state["risk_limit"]) and 0 < state["risk_limit"] <= 100
    except (ValueError, TypeError, KeyError):
        valid = False
    add("config", valid, "종목·전략·손실 한도 설정 확인" if valid else "종목·전략·손실 한도 설정을 확인하세요.")
    if not market_available:
        add("market", False, "공개 시세를 조회할 수 없습니다.")
    else:
        slow = state["settings"].get("slow", 100)
        enough = valid and len(candles) > slow + 1
        recent = bool(candles) and 0 <= now - candles[-1]["time"] <= 2 * INTERVAL
        add("market", enough and recent, "시세 봉 수·시각 확인" if enough and recent else "시세 봉 수가 부족하거나 시세가 오래되었습니다.")
        continuous = bool(candles) and all(
            math.isfinite(c[k]) and c[k] > 0 for c in candles for k in ("open", "close")
        ) and all(b["time"] - a["time"] == INTERVAL for a, b in zip(candles, candles[1:]))
        add("candles", continuous, "봉 가격·연속성 확인" if continuous else "봉 가격 또는 시간 간격을 확인하세요.")
    return {"ready": all(item["ok"] for item in result), "checked_at": now, "symbol": state["symbol"], "checks": result}
