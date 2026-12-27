"""Binance Spot Testnet adapter. No production exchange is created here."""
from decimal import Decimal, InvalidOperation

class TestnetOrders:
    def __init__(self, api_key, api_secret, exchange_factory=None):
        if not api_key or not api_secret:
            raise ValueError("Testnet credentials are required")
        if exchange_factory is None:
            import ccxt
            exchange_factory = ccxt.binance
        self.exchange = exchange_factory({"apiKey": api_key, "secret": api_secret,
                                          "enableRateLimit": True, "options": {"defaultType": "spot"}})
        self.exchange.set_sandbox_mode(True)
        self.exchange.load_markets()

    def market_order(self, symbol, side, amount, client_order_id):
        # The caller must persist the client ID before submitting and reconcile
        # an uncertain outcome before considering another submission.
        if symbol not in ("BTC/USDT", "ETH/USDT") or side not in ("buy", "sell"):
            raise ValueError("Unsupported symbol or side")
        if not client_order_id:
            raise ValueError("Client order ID is required")
        try:
            quantity = Decimal(str(amount))
        except InvalidOperation as exc:
            raise ValueError("Invalid amount") from exc
        if not quantity.is_finite() or quantity <= 0:
            raise ValueError("Amount must be positive and finite")
        precise = self.exchange.amount_to_precision(symbol, str(quantity))
        if Decimal(precise) <= 0:
            raise ValueError("Amount below exchange precision")
        return self.exchange.create_order(symbol, "market", side, float(precise), None,
                                          {"newClientOrderId": client_order_id})

    def find_order(self, symbol, client_order_id):
        return self.exchange.fetch_order(None, symbol, {"origClientOrderId": client_order_id})
