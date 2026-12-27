"""Expanding-window parameter selection for offline paper backtests."""
from engine import Settings
from history_eval import window

def candidates(base):
    base.validate()
    fasts = sorted({max(2, min(99, int(base.fast * factor + .5))) for factor in (.8, 1, 1.2)})
    slows = sorted({max(3, min(100, int(base.slow * factor + .5))) for factor in (.8, 1, 1.2)})
    return [Settings(base.initial, base.allocation, fast, slow)
            for fast in fasts for slow in slows if fast < slow and (base.strategy != "rsi" or slow <= 49)]

def walk_forward(candles, base, start):
    grid = candidates(base)
    if not grid:
        raise ValueError("No valid parameter candidates")
    count = len(candles) - start
    longest = max(p.slow for p in grid)
    if start < longest + 1:
        raise ValueError("Insufficient warmup")
    train_count = int(count * .6)
    bounds = [start + train_count + int((count-train_count)*i/3) for i in range(4)]
    bounds[-1] = len(candles)
    if train_count < longest + 2 or any(b-a < longest+2 for a,b in zip(bounds, bounds[1:])):
        raise ValueError("Period too short for three validation folds")
    folds = []
    for left, right in zip(bounds, bounds[1:]):
        scored = []
        for params in grid:
            train = window(candles, params, start, left)
            score = train["strategyReturn"] - train["strategyDrawdown"]
            scored.append((score, train, params))
        score, train, selected = max(scored, key=lambda item: (
            item[0], -item[1]["strategyDrawdown"],
            -abs(item[2].fast-base.fast)-abs(item[2].slow-base.slow), -item[2].fast, -item[2].slow))
        validation = window(candles, selected, left, right)
        folds.append({"fast": selected.fast, "slow": selected.slow, "score": score,
                      "training": train, "validation": validation})
    return {"candidate_count": len(grid), "folds": folds,
            "selection_rule": "training_return_minus_drawdown"}
