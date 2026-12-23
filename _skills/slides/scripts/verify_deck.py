#!/usr/bin/env python3
"""Verify an HTML slide deck's manifest, slide files, local asset links, and Jekyll safety.

Usage:
  python3 verify_deck.py [deck_dir]   (default: current working directory)
"""

import re
import sys
from pathlib import Path


def check_links(file_path: Path, base_dir: Path, errors: list[str]) -> None:
    text = file_path.read_text(encoding="utf-8")
    for ref in re.findall(r'(?:src|href)="([^"]+)"', text):
        if not ref or ref.startswith(("http://", "https://", "#", "mailto:", "data:", "/blogs/__")):
            continue
        clean = ref.split("?")[0].split("#")[0]
        if not clean:
            continue
        target = (base_dir / clean).resolve()
        if not target.exists():
            errors.append(f"Broken link in {file_path.name}: {ref} -> {target}")
    if "{{" in text or "{%" in text:
        errors.append(f"Potential Jekyll Liquid syntax in {file_path.name} (escaped or add .nojekyll)")


def main() -> int:
    root = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path.cwd()
    errors: list[str] = []

    manifest_path = root / "slides" / "manifest.js"
    if not manifest_path.exists():
        print(f"ERROR: Missing {manifest_path}")
        return 1

    manifest_js = manifest_path.read_text(encoding="utf-8")
    slide_files = re.findall(r'file:\s*"([^"]+)"', manifest_js)
    if not slide_files:
        errors.append("No slides found in slides/manifest.js")

    for rel in slide_files:
        slide_path = root / rel
        if not slide_path.exists():
            errors.append(f"Missing slide file listed in manifest: {rel}")
            continue
        check_links(slide_path, slide_path.parent, errors)

    for shell in ("index.html", "presenter.html"):
        shell_path = root / shell
        if shell_path.exists():
            check_links(shell_path, root, errors)

    if errors:
        print("VERIFICATION FAILED:")
        for e in errors:
            print("  -", e)
        return 1

    print(f"OK: {len(slide_files)} slides verified in {root}, zero broken links.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
