from dataclasses import asdict, dataclass, field

INTERVAL = 900_000
FEE = 0.001
SLIPPAGE = 0.0005

@dataclass
class Settings:
    initial: float = 1000
    allocation: float = 25
    fast: int = 7
    slow: int = 25

    def validate(self):
        import math
        if not math.isfinite(self.initial) or self.initial <= 0:
            raise ValueError("initial must be positive and finite")
        if not math.isfinite(self.allocation) or not 0 < self.allocation <= 100:
            raise ValueError("allocation must be in (0, 100]")
        if type(self.fast) is not int or type(self.slow) is not int or not 2 <= self.fast < self.slow <= 100:
            raise ValueError("periods must satisfy 2 <= fast < slow <= 100")

@dataclass
class Portfolio:
    cash: float
    quantity: float = 0
    cost: float = 0
    last_time: int = 0
    fills: list = field(default_factory=list)

def signal(candles, index, settings):
    if index < settings.slow:
        return None
    def average(end, period):
        return sum(c["close"] for c in candles[end-period+1:end+1]) / period
    before = average(index-1, settings.fast) - average(index-1, settings.slow)
    now = average(index, settings.fast) - average(index, settings.slow)
    return "buy" if before <= 0 < now else "sell" if before >= 0 > now else None

def step(portfolio, candles, index, settings, allow_buy=True):
    candle = candles[index]
    if candle["time"] <= portfolio.last_time:
        return
    side = signal(candles, index-1, settings) if index else None
    portfolio.last_time = candle["time"]
    if side == "buy" and allow_buy and not portfolio.quantity and portfolio.cash > 0:
        budget = min(portfolio.cash, settings.initial * settings.allocation / 100)
        price = candle["open"] * (1 + SLIPPAGE)
        quantity = budget / (price * (1 + FEE))
        portfolio.cash -= budget
        portfolio.quantity = quantity
        portfolio.cost = budget
        portfolio.fills.insert(0, dict(time=candle["time"], side=side, price=price,
                                       quantity=quantity, fee=quantity * price * FEE, realized=0))
    elif side == "sell" and portfolio.quantity > 0:
        price = candle["open"] * (1 - SLIPPAGE)
        fee = portfolio.quantity * price * FEE
        proceeds = portfolio.quantity * price - fee
        portfolio.fills.insert(0, dict(time=candle["time"], side=side, price=price,
            quantity=portfolio.quantity, fee=fee, realized=proceeds - portfolio.cost))
        portfolio.cash += proceeds
        portfolio.quantity = portfolio.cost = 0
