"""Serve an isolated synthetic paper environment for browser acceptance checks."""
import argparse
import tempfile
from pathlib import Path
from unittest.mock import patch

import uvicorn
import app as application
from acceptance_check import recent, historical

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=18000)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="thinkthenrun-acceptance-") as folder:
        with patch.object(application, "DB", Path(folder)/"paper.sqlite3"), \
             patch.object(application, "candles_for", recent), \
             patch.object(application.history, "history", historical):
            uvicorn.run(application.app, host="127.0.0.1", port=args.port, log_level="error")
