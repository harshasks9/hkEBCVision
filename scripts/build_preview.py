#!/usr/bin/env python3
"""Render the read-only keynote preview: embeds the three compiled decks and the newest CHANGELOG entry
into preview/template.html. Usage: build_preview.py OUT.html"""
import json, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
log = (root / "history/CHANGELOG.md").read_text()
start = log.index("\n## ") + 1
nxt = log.find("\n## ", start + 4)
entry = log[start: nxt if nxt != -1 else None].replace("\n---\n", "\n")
data = {k: (root / f"decks/ebc-{m}min.md").read_text() for k, m in (("t15", 15), ("t30", 30), ("t60", 60))}
data["log"] = entry
html = (root / "preview/template.html").read_text().replace("__DATA__", json.dumps(data).replace("</", "<\\/"))
pathlib.Path(sys.argv[1]).write_text(html)
print(f"wrote {sys.argv[1]} ({len(html)//1024} KB)")
