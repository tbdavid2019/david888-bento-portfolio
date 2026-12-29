#!/usr/bin/env python3
"""Unit tests for david888-bento-portfolio automated weekly upstream updater."""

from __future__ import annotations

import importlib.util
import json
import shutil
import tempfile
import unittest
from pathlib import Path
from unittest import mock


ROOT = Path(__file__).resolve().parents[1]
UPDATER_PATH = ROOT / "scripts/update-upstream-deps.py"


def load_updater():
    spec = importlib.util.spec_from_file_location("update_upstream_deps", UPDATER_PATH)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


class UpdatePortfolioUpstreamTest(unittest.TestCase):
    def setUp(self) -> None:
        self.updater = load_updater()

    def test_main_updates_compatible_packages_and_skips_majors(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tmp_root = Path(tmp)
            shutil.copy2(ROOT / "package.json", tmp_root / "package.json")
            shutil.copy2(ROOT / "package-lock.json", tmp_root / "package-lock.json")

            def fake_versions(pkg: str) -> list[str]:
                if pkg in ("react", "react-dom"):
                    return ["19.2.4", "19.3.1", "20.0.0"]
                if pkg in ("tailwindcss", "@tailwindcss/vite"):
                    return ["4.3.3", "4.3.5", "5.0.0"]
                return ["1.0.0"]

            def fake_latest(pkg: str) -> str:
                if pkg == "tailwind-merge":
                    return "3.7.3"
                if pkg == "vite":
                    return "8.4.6"
                if pkg == "typescript":
                    return "7.1.2"
                lock = json.loads((tmp_root / "package-lock.json").read_text(encoding="utf-8"))
                meta = lock.get("packages", {}).get(f"node_modules/{pkg}", {})
                if meta.get("version"):
                    return meta["version"]
                pkg_json = json.loads((tmp_root / "package.json").read_text(encoding="utf-8"))
                return str(pkg_json.get("overrides", {}).get(pkg, "1.0.0")).lstrip("^~")

            def fake_run(cmd, cwd=None, check=True, timeout=300):
                self.assertEqual(cmd, ["npm", "install"])
                return mock.Mock(returncode=0)

            with (
                mock.patch.object(self.updater, "ROOT", tmp_root),
                mock.patch.object(self.updater, "PACKAGE", tmp_root / "package.json"),
                mock.patch.object(self.updater, "LOCKFILE", tmp_root / "package-lock.json"),
                mock.patch.object(self.updater, "npm_view_versions", side_effect=fake_versions),
                mock.patch.object(self.updater, "npm_view_latest", side_effect=fake_latest),
                mock.patch.object(self.updater.subprocess, "run", side_effect=fake_run),
            ):
                self.updater.os.environ.pop("GITHUB_OUTPUT", None)
                self.updater.os.environ.pop("GITHUB_STEP_SUMMARY", None)
                self.updater.main()

            updated = json.loads((tmp_root / "package.json").read_text(encoding="utf-8"))
            self.assertEqual(updated["dependencies"]["react"], "^19.3.1")
            self.assertEqual(updated["dependencies"]["react-dom"], "^19.3.1")
            self.assertEqual(updated["dependencies"]["tailwind-merge"], "^3.7.3")
            self.assertEqual(updated["devDependencies"]["tailwindcss"], "^4.3.5")
            self.assertEqual(updated["devDependencies"]["@tailwindcss/vite"], "^4.3.5")
            self.assertEqual(updated["devDependencies"]["vite"], "^6.4.6")
            self.assertEqual(updated["devDependencies"]["typescript"], "~5.8.2")


if __name__ == "__main__":
    unittest.main()
