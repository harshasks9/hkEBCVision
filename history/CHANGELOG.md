# EBC Deck Changelog

Newest first. Each entry answers: *What landed? Which pillar/track changed? What did it replace?
Why does it matter in a customer conversation?* Signal decisions for every run are in `intel/signal-log.jsonl`.

---

## 2026-11-28 · v0.3.0 · Keynote website: a map you can fly through

**Run type:** presentation-layer release, requested by Harsha ("an annual keynote website with clickable
detail, Prezi style"). No new signals ingested; no proof point changed.

### What landed
| Change | What it replaced | Why it matters in the room |
|---|---|---|
| Zoomable map: seven territories (Act I, P1, P2, P3, P4, the Stack, the Finale), each with its signature line, every slide live inside it | Linear slide viewer | An executive sees the whole argument in one screen, then zooms where their interest is |
| 15/30/60 become **tours**: numbered flight paths across the same map, other slides dimmed | Three separate viewers | Same framework and caps; switch depth mid-meeting without changing decks |
| **Go deeper** on every slide: proof-point pills open a drawer with status tag, date, full detail, the "say it" line and source links, parsed live from `narrative/` | Proof only in speaker notes | Click-through evidence on demand; the deck and the narrative can't drift apart |
| Script and What-changed tabs in the drawer; drag to pan, scroll to zoom, O for overview, F for full screen | Fixed notes panel | Works as a website for self-serve viewing and as a presenter tool |
| Proof IDs added to slide headers (`| proof: P2-01,...`); `decks/src/map.json`; `preview/site.html`, `slides.js`, `slides.css` | `preview/template.html` (removed) | Daily runs update one narrative file and the site's drill-downs update with it |

### Unchanged
Slide caps (10 / 18 / 32), the 4 pillars and 8 differentiators, every confidence tag. † items still need
checking against primary sources.

**Commit:** `chore(ebc): 2026-11-28 - keynote website; zoomable map, tours, click-through proof`

---

## 2026-11-28 · v0.2.0 · Keynote pass: "The agentic enterprise"

**Run type:** presentation-layer release, requested by Harsha. No new signals ingested (same day as v0.1.0),
so every proof point, date and confidence tag is unchanged. What changed is the voice, the visuals and how the
decks are built.

**Slide caps kept.** "Super elaborate" is delivered through an infographic on almost every slide plus a
full speaker script, not through more slides. Each track now fills its cap exactly: 15-min 9 → **10**,
30-min 17 → **18**, 60-min 30 → **32**.

### What landed
| Change | Tracks | What it replaced | Why it matters in the room |
|---|---|---|---|
| Voice: Naval aphorism headline + Jobs one-idea reveal + Kurian proof underneath (`narrative/context/style.md`) | all | Descriptive headlines ("Pillar 1 · Employees…") | Every slide has a line an executive can repeat after the meeting |
| Five-act arc: Shift → Pillars → Stack → "One more thing" (Physical AI) → Path | all | Linear pillar walk | Builds to a reveal and ends on a decision, not a summary |
| 21 infographic types (steps, timeline, lifecycle loop, agent ID card, gateway flow, model router, semantic dumbbells, cost bars, defense rings, triangle, 8-tile grid, 30/60/90 chevrons…) | all | Text bullets and plain tables | The argument is visible before anyone reads |
| Signature line per pillar, reused verbatim in every track | all | Different phrasing per track | Consistency across 15/30/60 and between presenters |
| Single slide library (`decks/src/slides.md`) + `scripts/compile_decks.py` builds all three tracks | all | Three hand-written deck files | Surgical patches: fix a slide once, every track updates |
| New slides: Leverage ladder, Why-now timeline, Agent ID card, Agent Registry, observability board, model router, semantics benchmark, protocol stack, defense rings, accuracy pipeline, UCP hub, Antigravity flow, closing line | 30/60 | Reference-architecture text block, "Momentum" bullets | Each pillar now has an architecture-grade visual for the deep dive |
| Keynote preview: 1280×720 stage, real-slide filmstrip, speaker script, full-screen mode | n/a | Simple Markdown viewer | Rehearse it as it will be presented |

### Retired from the decks (still in the narrative files)
- 15-min "Momentum you can underwrite" stats slide. The numbers now appear inside the "Eight advantages" grid.
- 60-min agenda slide, and the 30/60 "90-day path" text slide. Replaced by the roadmap chevron infographic.

### Still open
- † figures (Q3 2026 Alphabet numbers, Fortune 100 share) are flagged on-slide until checked against the 10-Q.
- The "Claims-Triage-Agent" ID card and the ServiceNow example in the connectors grid are illustrative.
- Audience, industry and emphasis guesses in `assumptions.md` are unconfirmed.

**Commit:** `chore(ebc): 2026-11-28 - keynote pass; infographics, five-act arc, single slide library`

---

## 2026-11-28 · v0.1.0 · Baseline: "From AI pilots to an AI workforce"

**Run type:** initial build (no prior version to replace).
**Signals considered:** 31 · kept 21 · merged 3 · on hold 4 · discarded 3.
**Tracks:** 15-min (9 slides) · 30-min (17) · 60-min (30). All within caps.

### Top signals that shaped the baseline
| Signal | Date | Pillar / Diff. | Tracks | Why it matters in the room |
|---|---|---|---|---|
| Agent Identity OAuth GA + cross-cloud Agent Gateway | Nov 11–13 | P2, P4 Risk | 15/30/60 | Answers "who is accountable for an agent, and can you govern ones running on AWS/Azure?" |
| Agentic Data Cloud: BigQuery Graph, Spanner Omni, Iceberg federation GA | Nov 4 | P3, D4, P4 Accuracy | 15/30/60 | Intelligence at the data layer, without moving data off Databricks/Snowflake |
| Gemini 4 Neon GA in Gemini Enterprise | Nov 18 | P1, P3, D3 | 30/60 | Frontier model available to every seat, admin-controlled |
| Gemini agent + coworker agents in Workspace | Oct 8 | P1, P2 | 15/30/60 | AI inside the tools people already use; agents as colleagues |
| Microsoft 365 data store GA | Nov 19 | P1 | 30/60 | Removes the "we're an M365 shop" objection |
| Gemini Robotics 2.5 at Mercedes-Benz (96% kitting) | Nov 10 | D8 | 15/30/60 | Physical AI is in production lines, not demos |
| Alphabet Q3: Cloud +103%, $560B+ backlog | Oct 28 | D1 | 15/30/60 | Vendor durability; ⚠ verify against 10-Q |
| Deferred tier GA (50% off) + per-agent spend caps | Nov 16 / Oct 8 | P3, P4 Cost | 30/60 | Concrete cost levers the CFO can hold us to |

### Held for verification (not in any deck)
- Semantic governance AgentDojo result (48.7% → 0.9%): commentary only.
- Workspace MCP servers GA / Feb 2027 migration: headline only.
- Anthropic $40B / 5GW TPU deal and Workspace Studio usage numbers: single AI-authored source.

### Discarded
- Alphabet net-income decline (SpaceX mark-down): not a customer conversation.
- Antigravity visual redesign: cosmetic.
- AlloyDB Express preview: too granular for any track.

### Open assumptions (⚠ GUESS, see `narrative/context/assumptions.md`)
Audience = C-suite / CIO staff / architects by track; industry-neutral with manufacturing, retail, FSI examples;
multicloud + M365 customer; P2 gets the "why now" emphasis.

**Commit:** `chore(ebc): 2026-11-28 - baseline decks; agent identity and cross-cloud gateway lead`
