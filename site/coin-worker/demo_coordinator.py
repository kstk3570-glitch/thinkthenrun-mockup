"""Run an entirely local example with synthetic candles."""
import json
import tempfile
from pathlib import Path
from coordinator import OfflineCoordinator
from engine import Settings
from order_journal import OrderJournal
from replay import SimulatedExchange

def main():
    candles = [dict(time=(i+1)*900000, open=c, close=c)
               for i, c in enumerate([5, 4, 3, 2, 4, 7, 8, 4, 2, 1])]
    with tempfile.TemporaryDirectory() as folder:
        path = Path(folder) / "demo.sqlite3"
        exchange = SimulatedExchange(1)
        journal = OrderJournal(path, exchange)
        run = OfflineCoordinator(path, journal, exchange, "demo", Settings(1000, 25, 2, 3))
        for index in range(len(candles)):
            run.on_candle(candles, index)
        state = run.state()
        print(json.dumps({key: state[key] for key in ("cash", "quantity", "active", "events")},
                         indent=2, ensure_ascii=False))

if __name__ == "__main__":
    main()
