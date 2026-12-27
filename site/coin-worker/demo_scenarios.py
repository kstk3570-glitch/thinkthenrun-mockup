"""Synthetic offline scenarios for the trading dashboard."""
import json
import tempfile
from pathlib import Path
from coordinator import OfflineCoordinator
from engine import Settings, signal
from order_journal import OrderJournal
from replay import SimulatedExchange

SCENARIOS = ("normal", "partial", "canceled", "timeout")

class ScenarioExchange(SimulatedExchange):
    def __init__(self, scenario):
        super().__init__(1)
        self.scenario = scenario
        self.first = True
        self.final = {}
    def market_order(self, symbol, side, amount, client_id):
        first, self.first = self.first, False
        if first and self.scenario == "timeout":
            raise TimeoutError("Simulated response timeout")
        result = super().market_order(symbol, side, amount, client_id)
        if first and self.scenario == "partial":
            self.final[client_id] = result
            return {**result, "status": "open", "filled": amount / 2, "fee": result["fee"] / 2}
        if first and self.scenario == "canceled":
            return {**result, "status": "canceled", "filled": amount / 2, "fee": result["fee"] / 2}
        return result
    def find_order(self, symbol, client_id):
        return self.final[client_id]

def run_scenario(scenario):
    if scenario not in SCENARIOS:
        raise ValueError("Unknown scenario")
    candles = [dict(time=(i+1)*900000, open=c, close=c)
               for i, c in enumerate([5, 4, 3, 2, 4, 7, 8, 4, 2, 1])]
    steps = []
    def add_step(phase, state, index):
        active = state.get("active")
        steps.append({"index": len(steps)+1, "candle": index+1, "price": candles[index]["open"],
                      "signal": signal(candles, index-1, Settings(1000, 25, 2, 3)) if index else None,
                      "phase": phase, "cash": state["cash"], "quantity": state["quantity"],
                      "active": {"id": active["id"], "side": active["side"], "amount": active["amount"]} if active else None,
                      "events": [dict(e) for e in state["events"]]})
    with tempfile.TemporaryDirectory() as folder:
        path = Path(folder) / "demo.sqlite3"
        exchange = ScenarioExchange(scenario)
        journal = OrderJournal(path, exchange)
        run = OfflineCoordinator(path, journal, exchange, "demo", Settings(1000, 25, 2, 3))
        for index in range(len(candles)):
            state = run.on_candle(candles, index)
            active = state["active"]
            if active:
                record, progress = journal.snapshot(active["id"])
                add_step(progress["phase"] if progress else (record or {}).get("status", "pending"), state, index)
                if scenario == "partial":
                    journal.reconcile(active["id"])
                    state = run.apply_confirmed()
                elif scenario == "canceled":
                    state = run.settle_terminal(active["id"])
            add_step("blocked" if state["active"] else "settled", state, index)
        state = run.state()
        return {"scenario": scenario, "cash": state["cash"], "quantity": state["quantity"],
                "realized": state["realized"], "blocked": bool(state["active"]),
                "events": state["events"], "steps": steps}

def all_scenarios():
    return {name: run_scenario(name) for name in SCENARIOS}

if __name__ == "__main__":
    target = Path(__file__).resolve().parents[1] / "public" / "trading-demo.json"
    target.write_text(json.dumps(all_scenarios(), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(target)
