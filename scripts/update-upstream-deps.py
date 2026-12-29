#!/usr/bin/env python3
"""檢查並套用 david888-bento-portfolio 每週相容上游 NPM 套件更新。"""

from __future__ import annotations

import json
import os
import re
import subprocess
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]
PACKAGE = ROOT / "package.json"
LOCKFILE = ROOT / "package-lock.json"

ALIGNED_FAMILIES: dict[str, tuple[str, ...]] = {
    "tailwind": ("tailwindcss", "@tailwindcss/vite"),
    "react": ("react", "react-dom"),
    "types-react": ("@types/react", "@types/react-dom"),
}


def parse_semver(version: str) -> tuple[int, int, int, str] | None:
    match = re.fullmatch(r"v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?", version.strip())
    if not match:
        return None
    return (
        int(match.group(1)),
        int(match.group(2)),
        int(match.group(3)),
        match.group(4) or "",
    )


def split_spec(spec: str) -> tuple[str, str] | None:
    stripped = spec.strip()
    if stripped.startswith(("^", "~")):
        prefix, raw = stripped[0], stripped[1:]
    else:
        prefix, raw = "", stripped
    if parse_semver(raw) is None:
        return None
    return prefix, raw


def npm_view_latest(package_name: str) -> str:
    result = subprocess.run(
        ["npm", "view", package_name, "version"],
        cwd=ROOT,
        check=True,
        capture_output=True,
        text=True,
        timeout=30,
    )
    return result.stdout.strip()


def npm_view_versions(package_name: str) -> list[str]:
    result = subprocess.run(
        ["npm", "view", package_name, "versions", "--json"],
        cwd=ROOT,
        check=True,
        capture_output=True,
        text=True,
        timeout=30,
    )
    data = json.loads(result.stdout.strip() or "[]")
    return data if isinstance(data, list) else [str(data)]


def is_compatible_update(
    prefix: str,
    current_base: str,
    locked_version: str | None,
    latest: str,
) -> tuple[bool, str | None]:
    cur = parse_semver(current_base)
    lat = parse_semver(latest)
    if not cur or not lat or lat[3]:
        return False, None

    if prefix == "~":
        if lat[:2] != cur[:2]:
            return False, f"{locked_version or current_base} -> {latest}"
    elif cur[0] == 0:
        if lat[:2] != cur[:2]:
            return False, f"{locked_version or current_base} -> {latest}"
    elif lat[0] != cur[0]:
        return False, f"{locked_version or current_base} -> {latest}"

    baseline = parse_semver(locked_version) if locked_version else cur
    if baseline and lat[:3] > baseline[:3]:
        return True, None
    return False, None


def find_common_compatible_version(
    pkg_names: tuple[str, ...],
    specs: dict[str, tuple[str, str]],
    locked: dict[str, str | None],
) -> tuple[str | None, list[tuple[str, str]]]:
    first_prefix, _ = specs[pkg_names[0]]
    version_sets: list[set[str]] = []
    latest_per_pkg: dict[str, str] = {}
    for pkg in pkg_names:
        prefix, base = specs[pkg]
        locked_v = locked.get(pkg)
        all_vers = npm_view_versions(pkg)
        compat: set[str] = set()
        best_v = ""
        best_t = (-1, -1, -1)
        for v in all_vers:
            p = parse_semver(v)
            if not p or p[3]:
                continue
            if p[:3] > best_t:
                best_t = p[:3]
                best_v = v
            ok, _ = is_compatible_update(prefix or first_prefix, base, locked_v, v)
            if ok:
                compat.add(v)
        latest_per_pkg[pkg] = best_v
        version_sets.append(compat)

    common = set.intersection(*version_sets) if version_sets else set()
    if common:
        best_common = max(common, key=lambda s: parse_semver(s)[:3])  # type: ignore[index]
        return best_common, []

    skipped: list[tuple[str, str]] = []
    for pkg, lat in latest_per_pkg.items():
        prefix, base = specs[pkg]
        locked_v = locked.get(pkg)
        if lat and lat != (locked_v or base):
            _, reason = is_compatible_update(prefix, base, locked_v, lat)
            if reason:
                skipped.append((pkg, reason))
    return None, skipped


def update_npm_packages() -> tuple[list[tuple[str, str, str, str]], list[tuple[str, str]]]:
    package = json.loads(PACKAGE.read_text(encoding="utf-8"))
    lock = json.loads(LOCKFILE.read_text(encoding="utf-8"))
    lock_packages: dict[str, Any] = lock.get("packages", {})

    updated: list[tuple[str, str, str, str]] = []
    skipped_majors: list[tuple[str, str]] = []
    handled: set[str] = set()

    for family_name, sec in (("react", "dependencies"), ("tailwind", "devDependencies")):
        sec_deps = package.get(sec, {})
        members = ALIGNED_FAMILIES[family_name]
        if all(m in sec_deps for m in members):
            parsed = {m: split_spec(sec_deps[m]) for m in members}
            if all(parsed.values()):
                specs = {m: parsed[m] for m in members}  # type: ignore[misc]
                locked = {m: lock_packages.get(f"node_modules/{m}", {}).get("version") for m in members}
                handled.update(members)
                target, fam_skipped = find_common_compatible_version(members, specs, locked)  # type: ignore[arg-type]
                skipped_majors.extend(fam_skipped)
                if target:
                    for m in members:
                        prefix, base = specs[m]  # type: ignore[misc]
                        old_v = locked.get(m) or base
                        sec_deps[m] = f"{prefix}{target}"
                        updated.append((sec, m, old_v, target))

    for section in ("dependencies", "devDependencies"):
        sec_deps = package.get(section, {})
        for pkg_name, spec in list(sec_deps.items()):
            if pkg_name in handled:
                continue
            split = split_spec(spec)
            if not split:
                continue
            prefix, base = split
            locked_ver = lock_packages.get(f"node_modules/{pkg_name}", {}).get("version")
            latest = npm_view_latest(pkg_name)
            should_update, skipped = is_compatible_update(prefix, base, locked_ver, latest)
            if skipped:
                skipped_majors.append((pkg_name, skipped))
            if should_update:
                sec_deps[pkg_name] = f"{prefix}{latest}"
                updated.append((section, pkg_name, locked_ver or base, latest))

    overrides = package.get("overrides", {})
    for pkg_name, spec in list(overrides.items()):
        if not isinstance(spec, str):
            continue
        split = split_spec(spec)
        if not split:
            continue
        prefix, base = split
        latest = npm_view_latest(pkg_name)
        should_update, skipped = is_compatible_update(prefix, base, base, latest)
        if skipped:
            skipped_majors.append((f"override:{pkg_name}", skipped))
        if should_update:
            overrides[pkg_name] = f"{prefix}{latest}"
            updated.append(("overrides", pkg_name, base, latest))

    if updated:
        PACKAGE.write_text(json.dumps(package, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        subprocess.run(["npm", "install"], cwd=ROOT, check=True, timeout=300)

    return updated, skipped_majors


def write_output(name: str, value: str) -> None:
    output_path = os.environ.get("GITHUB_OUTPUT")
    if output_path:
        with open(output_path, "a", encoding="utf-8") as handle:
            handle.write(f"{name}={value}\n")


def write_summary(
    npm_changes: list[tuple[str, str, str, str]],
    skipped_majors: list[tuple[str, str]],
) -> None:
    summary_path = os.environ.get("GITHUB_STEP_SUMMARY")
    lines = ["### david888-bento-portfolio Weekly Upstream Update Check", ""]
    if npm_changes:
        lines.append(f"- **NPM updates ({len(npm_changes)})**:")
        for sec, pkg, old_v, new_v in npm_changes:
            lines.append(f"  - `{sec}` `{pkg}`: `{old_v}` -> `{new_v}`")
    else:
        lines.append("- **NPM updates**: none within compatible semver tracks")
    if skipped_majors:
        lines.append("")
        lines.append("#### Skipped Major / Minor-Locked Releases")
        for pkg, desc in skipped_majors:
            lines.append(f"- `{pkg}`: `{desc}`")
    text = "\n".join(lines) + "\n"
    print(text)
    if summary_path:
        with open(summary_path, "a", encoding="utf-8") as handle:
            handle.write(text)


def main() -> None:
    npm_changes, skipped_majors = update_npm_packages()
    write_output("changed", "true" if npm_changes else "false")
    write_output("npm_changed_count", str(len(npm_changes)))
    write_summary(npm_changes, skipped_majors)


if __name__ == "__main__":
    main()
