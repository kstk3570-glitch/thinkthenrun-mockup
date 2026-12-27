from datetime import datetime, timezone

def assess(risk, timestamp, cash, quantity, price, limit):
    """Mark equity at the supplied price. A daily breach remains latched."""
    day = datetime.fromtimestamp(timestamp / 1000, timezone.utc).date().isoformat()
    equity = cash + quantity * price
    if not risk or risk.get("day") != day:
        risk = {"day": day, "opening_equity": equity, "blocked": False, "loss_pct": 0.0}
    else:
        risk = dict(risk)
    opening = risk["opening_equity"]
    risk["loss_pct"] = max(0.0, (opening - equity) / opening * 100) if opening > 0 else 0.0
    risk["blocked"] = risk["blocked"] or risk["loss_pct"] >= limit
    return risk
