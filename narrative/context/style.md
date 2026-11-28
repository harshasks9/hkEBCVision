---
title: Presentation voice and infographic grammar
updated: 2026-11-28
---

# Voice: Naval × Jobs, carrying Kurian's substance, at flagship-keynote scale

| Layer | Borrowed from | Rule on every slide |
|---|---|---|
| **The line** | Naval | One aphorism-grade headline that would survive as a tweet. A principle, not a feature. |
| **The reveal** | Jobs | One idea per slide. Rule of three. Big numbers alone on the screen. Save Physical AI for "one more thing". |
| **The proof** | Kurian | Underneath every line: the shipped product, its status (GA/Preview), the date, the customer. Full-stack framing. No proof, no slide. |
| **The production** | Flagship keynote | Dark stage, one accent colour per pillar, an infographic on almost every slide, act structure, a closing call to action. |

## Narrative arc (acts)
1. **The shift**: a new kind of leverage (agents), why now, three shifts plus one set of guardrails.
2. **The four pillars**: P1 Employees (blue) · P2 Agents (red) · P3 Workflows (yellow) · P4 Conditions (green).
3. **The stack**: why only a full-stack company can deliver P1 to P4 at the lowest cost and risk (D1–D8).
4. **One more thing**: Physical AI.
5. **The path**: 30/60/90 and the ask.

## Signature lines (reuse verbatim across tracks)
- Opening: "Every era gets a new kind of leverage. This one can act on its own."
- P1: "The best interface is the one you already use."
- P2: "Hire your agents the way you hire your people."
- P3: "The right model. Your context. Triggered by meaning."
- P4: "Cheap. Safe. Right. Don't pick two."
- Stack: "Every layer you don't own is a tax you pay on every token."
- Close: "Play long games with long-term platforms."

## Slide syntax (decks/src/slides.md)
- Slides are separated by `---`. Each starts with `<!-- id: <slide-id> | layout: <title|statement|split|full> | pillar: <P1-P4|stack|none> -->`.
- `### kicker`, `# headline`, then short body text or bullets.
- One fenced ```viz block holding JSON: `{"type": "...", ...}`. Item `"v": 1` marks a figure that still needs
  verification; the renderer adds a † and a footnote.
- `Note:` lines are the speaker script (what to say, not what's on screen).

## Viz types (renderer: preview/template.html)
steps · timeline · pillars · stats · dual · hub · units · flow · cycle · idcard · hier · board · columns ·
router · compare · stack · triangle · bars · rings · grid8 · roadmap

## Budget rule (unchanged)
Slide caps stay at 10 / 18 / 32. "Elaborate" is delivered by infographics and speaker script, not by
adding slides. Every track is compiled from one slide library by `scripts/compile_decks.py`.
