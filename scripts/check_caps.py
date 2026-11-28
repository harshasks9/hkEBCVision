#!/usr/bin/env python3
"""Enforce slide caps for the three EBC tracks. Slides are separated by lines that are exactly '---'.
The first block (front matter between the first two '---' lines) is not a slide."""
import pathlib, sys

CAPS = {"ebc-15min.md": (8, 10), "ebc-30min.md": (15, 18), "ebc-60min.md": (28, 32)}
root = pathlib.Path(__file__).resolve().parent.parent / "decks"
ok = True
for name, (lo, hi) in CAPS.items():
    text = (root / name).read_text()
    blocks = [b for b in text.split("\n---\n")]
    # blocks[0] is front matter (file starts with '---')
    slides = [b for b in blocks[1:] if b.strip()]
    n = len(slides)
    status = "OK" if lo <= n <= hi else "OUT OF RANGE"
    if status != "OK":
        ok = False
    print(f"{name}: {n} slides (cap {lo}-{hi}) {status}")
sys.exit(0 if ok else 1)
