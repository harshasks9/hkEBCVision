#!/usr/bin/env python3
"""Compile decks/ebc-*.md from the slide library (decks/src/slides.md) and track lists (decks/src/tracks.json).
Fails if a track references an unknown slide, a viz block is not valid JSON, or a cap is exceeded."""
import json, pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "decks/src/slides.md").read_text()
tracks = json.loads((root / "decks/src/tracks.json").read_text())
version = re.search(r"^version: (.+)$", src, re.M).group(1)

slides = {}
for block in src.split("\n---\n")[1:]:
    block = block.strip()
    m = re.match(r"<!-- id: ([\w-]+) \|", block)
    if not m:
        continue
    for viz in re.findall(r"```viz\n(.*?)\n```", block, re.S):
        try:
            json.loads(viz)
        except json.JSONDecodeError as e:
            sys.exit(f"bad viz JSON in {m.group(1)}: {e}")
    slides[m.group(1)] = block

ok = True
for name, t in tracks.items():
    missing = [s for s in t["slides"] if s not in slides]
    if missing:
        sys.exit(f"{name}: unknown slides {missing}")
    lo, hi = t["cap"]
    n = len(t["slides"])
    if not lo <= n <= hi:
        ok = False
    head = (f"---\ntrack: {t['label']}\nversion: {version}\nslides: {n} (cap {lo}–{hi})\n"
            f"compiled_from: decks/src/slides.md via scripts/compile_decks.py (do not edit by hand)\n---\n")
    (root / "decks" / name).write_text(head + "\n---\n".join(slides[s] for s in t["slides"]) + "\n")
    print(f"{name}: {n} slides (cap {lo}-{hi}) {'OK' if lo <= n <= hi else 'OUT OF RANGE'}")
unused = set(slides) - {s for t in tracks.values() for s in t["slides"]}
if unused:
    print("unused library slides:", sorted(unused))
sys.exit(0 if ok else 1)
