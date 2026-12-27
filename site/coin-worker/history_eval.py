"""Windowed historical evaluation using the same paper strategy and costs."""
from engine import Portfolio, step, FEE, SLIPPAGE

def window(candles, settings, start, end):
    if not 0 <= start < end <= len(candles):
        raise ValueError("Invalid evaluation window")
    portfolio = Portfolio(settings.initial)
    peak = hold_peak = hold_cash = settings.initial
    drawdown = hold_drawdown = hold_qty = 0.0
    first = max(start, settings.slow + 1)
    for i in range(start, end):
        step(portfolio, candles, i, settings)
        if i == first:
            budget = settings.initial * settings.allocation / 100
            hold_qty = budget / (candles[i]["open"] * (1 + SLIPPAGE) * (1 + FEE))
            hold_cash -= budget
        equity = portfolio.cash + portfolio.quantity * candles[i]["close"]
        hold_equity = hold_cash + hold_qty * candles[i]["close"]
        peak, hold_peak = max(peak, equity), max(hold_peak, hold_equity)
        drawdown = max(drawdown, (peak-equity)/peak*100)
        hold_drawdown = max(hold_drawdown, (hold_peak-hold_equity)/hold_peak*100)
    close = candles[end-1]["close"]
    return {"start": candles[start]["time"], "end": candles[end-1]["time"], "bars": end-start,
            "strategyReturn": ((portfolio.cash + portfolio.quantity*close)/settings.initial-1)*100,
            "strategyDrawdown": drawdown, "trades": len(portfolio.fills),
            "holdReturn": ((hold_cash + hold_qty*close)/settings.initial-1)*100,
            "holdDrawdown": hold_drawdown}

def evaluate_history(candles, settings, start):
    settings.validate()
    count = len(candles) - start
    if count <= settings.slow + 1 or start < settings.slow + 1:
        raise ValueError("Insufficient evaluation or warmup candles")
    overall = window(candles, settings, start, len(candles))
    minimum = settings.slow + 2
    if count < minimum * 2:
        return {"overall": overall, "training": None, "validation": None}
    split = start + min(count-minimum, max(minimum, int(count*0.7)))
    return {"overall": overall, "training": window(candles, settings, start, split),
            "validation": window(candles, settings, split, len(candles))}
