# Harsha EBC Deck — Living Executive Briefing System

An always-current Executive Briefing Center deck in three time horizons, rebuilt from a
single narrative source and tracked with an auditable history.

```
decks/                 compiled output (never edit by hand; run scripts/compile_decks.py)
  src/slides.md        the slide library: every slide once, with its infographic spec and speaker script
  src/tracks.json      which library slides each track uses, and the slide caps
  src/map.json         where each slide sits on the keynote-website map (territory per act/pillar)
  ebc-15min.md         8–10 slides  · strategic framing, one takeaway per pillar
  ebc-30min.md         15–18 slides · 4 pillars + execution vectors + differentiators
  ebc-60min.md         28–32 slides · architecture, proof points, ecosystem bets
narrative/
  pillars/             source of truth for the 4 strategic pillars (P1–P4)
  context/             the 8 Google differentiators (D1–D8) + market proof + assumptions
intel/
  sources.yaml         where the daily run looks for news
  signal-log.jsonl     every item considered, its score and the keep/hold/discard decision
history/CHANGELOG.md   executive-narrative changelog (newest first)
scripts/compile_decks.py  builds the three tracks from the library and enforces caps
scripts/check_caps.py  re-checks slide caps on the compiled decks
scripts/build_preview.py  builds the keynote website (preview/site.html + slides.js/.css) into one HTML file:
                       a zoomable map (decks/src/map.json), 15/30/60 tours, and click-through proof points
                       parsed live from narrative/
narrative/context/style.md  the presentation voice, act structure, signature lines and viz grammar
```

## Conventions
- **Slides** in `decks/` are separated by a line containing only `---`. Slide 1 starts after the front matter.
- **Proof points** in `narrative/` carry an ID (`P2-03`, `D5-01`), a date, a source, a confidence tag
  (`[confirmed]` = Google primary source, `[reported]` = credible secondary, `[verify]` = needs a check before
  it goes in front of a customer) and a `tracks:` tag saying which decks use it (15/30/60).
- **Budget rule**: each pillar holds at most 5 live proof points; adding a 6th means retiring one to
  the `Retired` section of that file, with the date and reason.
- **Assumptions** about audience, industry and emphasis live in `narrative/context/assumptions.md`
  and are marked `⚠ GUESS` until Harsha confirms them.

## Daily run (manual for now; no schedule set)
1. Ingest from `intel/sources.yaml` since last run date in CHANGELOG.
2. Score (Impact 1–5, Pillar Fit, Shelf Life) and append every decision to `intel/signal-log.jsonl`.
3. Patch only the affected `narrative/` files; retire to respect budgets.
4. Edit `decks/src/slides.md` only where a proof point changed; run `python3 scripts/compile_decks.py`,
   then `python3 scripts/build_preview.py <out.html>` and republish the preview.
5. Prepend to `history/CHANGELOG.md`; commit `chore(ebc): YYYY-MM-DD - <top signal summary>`.
