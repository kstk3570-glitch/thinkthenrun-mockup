"""Offline strategy-to-order replay. Uses only a simulated exchange."""
import json
import math
from engine import signal, FEE, SLIPPAGE, INTERVAL

class SimulatedExchange:
    def __init__(self, price):
        self.price = price
        self.orders = {}

    def market_order(self, symbol, side, amount, client_id):
        price = self.price * (1 + SLIPPAGE if side == "buy" else 1 - SLIPPAGE)
        quantity = float(amount)
        result = {"id": client_id, "status": "closed", "average": price,
                  "filled": quantity, "fee": quantity * price * FEE}
        self.orders[client_id] = result
        return result

    def find_order(self, symbol, client_id):
        return self.orders[client_id]

def replay(candles, settings, journal, exchange, symbol="BTC/USDT"):
    if not isinstance(exchange, SimulatedExchange) or journal.adapter is not exchange:
        raise ValueError("Replay requires the same simulated exchange in the journal")
    settings.validate()
    for index, candle in enumerate(candles):
        if not all(math.isfinite(candle[k]) and candle[k] > 0 for k in ("open", "close")):
            raise ValueError("Invalid candle price")
        if index and candle["time"] - candles[index-1]["time"] != INTERVAL:
            raise ValueError("Candle times must be continuous")
    cash, quantity = settings.initial, 0.0
    for index in range(1, len(candles)):
        candle = candles[index]
        side = signal(candles, index-1, settings)
        if side == "buy" and quantity == 0:
            price = candle["open"] * (1 + SLIPPAGE)
            amount = min(cash, settings.initial * settings.allocation / 100) / (price * (1 + FEE))
        elif side == "sell" and quantity > 0:
            amount = quantity
        else:
            continue
        if amount <= 0:
            continue
        exchange.price = candle["open"]
        client_id = f"replay-{symbol.replace('/', '')}-{candle['time']}-{side}"
        record = journal.submit(symbol, side, amount, client_id)
        if record["status"] != "acknowledged":
            raise RuntimeError("Order outcome is uncertain; replay stopped")
        progress = journal.progress(client_id)
        if not progress or not progress["can_continue"]:
            raise RuntimeError("Order fill is not confirmed; replay stopped")
        fill = json.loads(record["result"])
        if fill.get("status") != "closed" or not math.isclose(fill["filled"], amount):
            raise RuntimeError("Incomplete fill; replay stopped")
        if side == "buy":
            cash -= fill["filled"] * fill["average"] + fill["fee"]
            quantity = fill["filled"]
        else:
            cash += fill["filled"] * fill["average"] - fill["fee"]
            quantity = 0
    return {"cash": cash, "quantity": quantity}
