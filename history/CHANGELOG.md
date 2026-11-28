# EBC Deck Changelog

Newest first. Each entry answers: *What landed? Which pillar/track changed? What did it replace?
Why does it matter in a customer conversation?* Signal decisions for every run are in `intel/signal-log.jsonl`.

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
