"""Normalize cumulative order updates without treating acknowledgement as a fill."""
from decimal import Decimal, InvalidOperation

def number(value):
    if value is None:
        return None
    try:
        result = Decimal(str(value))
    except (InvalidOperation, ValueError):
        raise ValueError("Invalid order quantity") from None
    if not result.is_finite() or result < 0:
        raise ValueError("Invalid order quantity")
    return result

def normalize_order(response, requested, previous=None):
    requested = number(requested)
    if requested is None or requested <= 0 or not isinstance(response, dict):
        raise ValueError("Invalid order response")
    filled = number(response.get("filled"))
    confirmed_filled = filled is not None
    average = number(response.get("average"))
    confirmed_average = average is not None and average > 0
    reported_amount = number(response.get("amount"))
    amount = requested if reported_amount is None else reported_amount
    tolerance = max(Decimal("0.000000000001"), requested * Decimal("0.000000000001"))
    if abs(amount - requested) > tolerance or (filled is not None and filled > requested + tolerance):
        raise ValueError("Order amount mismatch")
    if previous:
        old = number(previous.get("filled"))
        if old is not None and filled is not None and filled + tolerance < old:
            raise ValueError("Cumulative fill decreased")
    status = response.get("status")
    if status == "closed" and filled is not None and abs(filled - requested) <= tolerance:
        phase = "filled"
    elif status in ("canceled", "cancelled", "expired", "rejected") and filled is not None:
        phase = "canceled" if status in ("canceled", "cancelled", "expired") else "rejected"
    elif status in ("open", "new", "partially_filled") and filled is not None:
        phase = "partial" if filled > 0 else "open"
    else:
        phase = "unknown"
    if previous and previous["phase"] in ("filled", "canceled", "rejected"):
        old_filled = number(previous.get("filled"))
        if phase != previous["phase"] or (old_filled is not None and filled is not None and abs(filled - old_filled) > tolerance):
            raise ValueError("Terminal order state changed")
    if filled is None and previous:
        filled = number(previous.get("filled"))
    if average is None and previous:
        average = number(previous.get("average"))
    return {"phase": phase, "filled": str(filled) if filled is not None else None,
            "remaining": str(max(Decimal(0), requested-filled)) if filled is not None else None,
            "average": str(average) if average is not None else None,
            "can_continue": phase == "filled" and confirmed_average,
            "settleable": phase in ("canceled", "rejected") and confirmed_filled
                and (filled == 0 or confirmed_average)}
