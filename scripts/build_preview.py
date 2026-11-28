#!/usr/bin/env python3
"""Build the keynote website: one self-contained HTML file with a zoomable map of every slide
(decks/src/map.json), 15/30/60 tour paths (decks/src/tracks.json), and click-through proof points parsed
from narrative/. Usage: build_preview.py OUT.html"""
import json, pathlib, re, sys
root = pathlib.Path(__file__).resolve().parent.parent

def proofs():
    out = {}
    files = sorted((root / "narrative/pillars").glob("*.md")) + [root / "narrative/context/differentiators.md"]
    for f in files:
        section = ""
        lines = f.read_text().split("\n")
        i = 0
        while i < len(lines):
            l = lines[i]
            if l.startswith("## "):
                section = l[3:].strip()
            m = re.match(r"^- \*\*([PD]\d-\d\d)(?: · ([^*]+))?\*\*\s*(.*)$", l)
            if m and not section.lower().startswith("retired"):
                pid, title, rest = m.group(1), (m.group(2) or "").strip(), m.group(3)
                body = [rest]
                i += 1
                while i < len(lines) and lines[i].startswith("  ") and not lines[i].lstrip().startswith("- **"):
                    body.append(lines[i].strip()); i += 1
                text = " ".join(b for b in body if b)
                tags = re.findall(r"\[([a-z][^\]]*)\]", text)
                urls = re.findall(r"https?://[^\s;)]+", text)
                say = re.findall(r"\*Say it:\*\s*(.*?)(?=$|\s+Source)", text)
                tracks = re.search(r"tracks: ([\d/]+)", text)
                date = re.match(r"\(([^)]*)\)", text.strip())
                clean = re.sub(r"\*Say it:\*.*?(?=Source|$)", "", text)
                clean = re.sub(r"(Sources?|Lead): .*$", "", clean)
                clean = re.sub(r"^\([^)]*\)\s*", "", clean.strip())
                clean = re.sub(r"\[[a-z][^\]]*\]|· tracks: [\d/]+", "", clean).strip(" ·")
                if not title:
                    title = clean.split(":")[0][:80] if ":" in clean[:80] else ""
                out[pid] = {"id": pid, "title": title, "section": section, "file": str(f.relative_to(root)),
                            "date": date.group(1) if date else "", "tag": tags[0] if tags else "",
                            "text": re.sub(r"\s+", " ", clean).replace("*", ""), "say": say[0].strip() if say else "",
                            "urls": urls, "tracks": tracks.group(1) if tracks else ""}
                continue
            i += 1
    return out

log = (root / "history/CHANGELOG.md").read_text()
s = log.index("\n## ") + 1
e = log.find("\n## ", s + 4)
data = {"lib": (root / "decks/src/slides.md").read_text(),
        "tracks": json.loads((root / "decks/src/tracks.json").read_text()),
        "map": json.loads((root / "decks/src/map.json").read_text()),
        "proofs": proofs(),
        "log": log[s: e if e != -1 else None].replace("\n---\n", "\n")}
pre = root / "preview"
html = (pre / "site.html").read_text()
html = html.replace("/*__SLIDES_CSS__*/", (pre / "slides.css").read_text())
html = html.replace("/*__SLIDES_JS__*/", (pre / "slides.js").read_text())
html = html.replace("__DATA__", json.dumps(data).replace("</", "<\\/"))
pathlib.Path(sys.argv[1]).write_text(html)
print(f"wrote {sys.argv[1]} ({len(html)//1024} KB), {len(data['proofs'])} proof points")
