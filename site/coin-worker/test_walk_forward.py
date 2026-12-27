import tempfile
import unittest
from pathlib import Path
from engine import Settings, INTERVAL
from walk_forward import candidates, walk_forward

class WalkForwardTest(unittest.TestCase):
    def test_candidates_and_no_future_leakage(self):
        base = Settings(1000, 25, 3, 6)
        grid = candidates(base)
        self.assertLessEqual(len(grid), 9)
        for p in grid:
            p.validate()
        warmup = max(p.slow for p in grid) + 1
        candles = [dict(time=(i+1)*INTERVAL, open=100+i%13, close=100+i%13)
                   for i in range(400)]
        first = walk_forward(candles, base, warmup)
        boundary = first["folds"][0]["validation"]["start"]
        changed = [dict(c, open=500, close=500) if c["time"] >= boundary else c for c in candles]
        second = walk_forward(changed, base, warmup)
        self.assertEqual(len(first["folds"]), 3)
        self.assertEqual(first["folds"][0]["training"], second["folds"][0]["training"])
        self.assertEqual(first["folds"][0]["fast"], second["folds"][0]["fast"])
        self.assertEqual(first["folds"][0]["slow"], second["folds"][0]["slow"])
        for a,b in zip(first["folds"], first["folds"][1:]):
            self.assertLess(a["validation"]["end"], b["validation"]["start"])

    def test_insufficient_history(self):
        with self.assertRaises(ValueError):
            walk_forward([dict(time=i*INTERVAL, open=1, close=1) for i in range(20)], Settings(), 12)

if __name__ == "__main__":
    unittest.main()
