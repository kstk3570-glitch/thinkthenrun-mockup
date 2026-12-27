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
    strategy: str = "sma"

    def validate(self):
        import math
        if self.strategy not in ("sma", "ema", "rsi", "channel", "momentum"):
            raise ValueError("Unknown strategy")
        if not math.isfinite(self.initial) or self.initial <= 0:
            raise ValueError("initial must be positive and finite")
        if not math.isfinite(self.allocation) or not 0 < self.allocation <= 100:
            raise ValueError("allocation must be in (0, 100]")
        if type(self.fast) is not int or type(self.slow) is not int or not 2 <= self.fast < self.slow <= 100:
            raise ValueError("periods must satisfy 2 <= fast < slow <= 100")
        if self.strategy == "rsi" and self.slow > 49:
            raise ValueError("RSI threshold must be at most 49")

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
    closes = [c["close"] for c in candles[max(0, index-settings.slow*3):index+1]]
    if settings.strategy == "rsi":
        changes = [closes[i]-closes[i-1] for i in range(len(closes)-settings.fast, len(closes))]
        gain = sum(max(0, x) for x in changes)
        loss = sum(max(0, -x) for x in changes)
        rsi = 50 if gain == loss == 0 else 100 * gain / (gain + loss)
        return "buy" if rsi <= settings.slow else "sell" if rsi >= 100-settings.slow else None
    if settings.strategy == "channel":
        prior = closes[:-1]
        return "buy" if closes[-1] > max(prior[-settings.slow:]) else "sell" if closes[-1] < min(prior[-settings.fast:]) else None
    if settings.strategy == "momentum":
        trend = sum(closes[-settings.slow:]) / settings.slow
        change = closes[-1] - closes[-1-settings.fast]
        return "buy" if change > 0 and closes[-1] > trend else "sell" if change < 0 and closes[-1] < trend else None
    if settings.strategy == "ema":
        def ema(period):
            value = closes[0]
            alpha = 2 / (period+1)
            for close in closes[1:-1]:
                value += alpha * (close-value)
            return value, value + alpha * (closes[-1]-value)
        a, b = ema(settings.fast), ema(settings.slow)
        before, now = a[0]-b[0], a[1]-b[1]
        return "buy" if before <= 0 < now else "sell" if before >= 0 > now else None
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
