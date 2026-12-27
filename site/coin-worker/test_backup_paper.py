import sqlite3
import tempfile
import unittest
from contextlib import closing
from pathlib import Path
from backup_paper import backup

class BackupTest(unittest.TestCase):
    def test_snapshot_and_no_overwrite(self):
        with tempfile.TemporaryDirectory() as folder:
            source = Path(folder) / "source.sqlite3"
            target = Path(folder) / "backup.sqlite3"
            with closing(sqlite3.connect(source)) as db:
                db.execute("CREATE TABLE sample (value TEXT)")
                db.execute("INSERT INTO sample VALUES ('paper')")
                db.commit()
                backup(source, target)
            with closing(sqlite3.connect(target)) as db:
                self.assertEqual(db.execute("SELECT value FROM sample").fetchone()[0], "paper")
            with self.assertRaises(FileExistsError):
                backup(source, target)

    def test_missing_source(self):
        with tempfile.TemporaryDirectory() as folder:
            with self.assertRaises(ValueError):
                backup(Path(folder) / "missing", Path(folder) / "out")
