---
pillar: P3
title: Workflows Becoming More Intelligent, Autonomous & Automated
updated: 2026-11-28 (v0.2.0)
budget: 5 live proof points
---

# P3 · Workflows Becoming More Intelligent, Autonomous & Automated

**Signature line (keynote):** "The right model. Your context. Triggered by meaning."

**One-line takeaway (15-min):** The right model for each step, grounded where your data already lives,
triggered by meaning and events rather than a cron job.

**Customer question it answers:** "How do we go from chat pilots to processes that run themselves?"

## Execution vector: More Intelligent
Frontier models, reliable tool calling, dynamic routing (right model for the right workload).

## Execution vector: More Autonomous
Grounded in organizational context by embedding intelligence at the data layer.

## Execution vector: More Automated
Semantic and event-driven triggers, beyond time schedules and if-this-then-that.

## Live proof points
- **P3-01 · Gemini 4 family = a routing menu, not one model** (Sep–Nov 2026) [confirmed titles; reported specs] · tracks: 15/30/60
  Argon (limited preview, 2026-09-30, frontier, leads agentic robotics evals), Carbon (Oct 2026, $4/$20 per
  1M tokens after Nov 30 promo), Hydrogen (Nov 2026), Neon (GA in Gemini Enterprise 2026-11-18; 1M-token
  multimodal context, $3/$15 per 1M tokens, ~110 tokens/s, about 2x Carbon's speed). Plus Gemini 3.x Flash
  tiers for high-volume work. Smart Routing in the Gemini agent picks across Gemini and Claude.
  Sources: https://deepmind.google/models/ ; https://the-decoder.com/ (2026-11-19) ; GE release notes.
  ⚠ Exact flagship ordering (Hydrogen vs Argon) unconfirmed. Say "Gemini 4 family" in the 15-min track.

- **P3-02 · Intelligence at the data layer: Agentic Data Cloud** (2026-11-04) [confirmed] · tracks: 15/30/60
  BigQuery Graph GA (graph analytics on existing tables, zero ETL); Spanner Omni GA; Iceberg catalog
  federation with Databricks Unity, Snowflake Horizon and AWS Glue GA; semantic models in Knowledge Catalog
  GA (BigQuery, LookML, Databricks, Snowflake, dbt, SAP); Data Agent Kit GA (works in VS Code, Claude Code,
  Antigravity via MCP). Google-internal: Knowledge Catalog makes agents ~4x more accurate with up to 75%
  fewer tokens. Customers named: PayPal, Siemens, Telus, Vodafone, Walmart.
  Source: https://cloud.google.com/blog/products/databases/whats-new-across-googles-agentic-data-cloud
  *Say it:* "Agents get smarter when they understand your business semantics, and that lives in the data layer."

- **P3-03 · Automation that runs on events and cheap off-peak capacity** (2026-11-16) [confirmed] · tracks: 30/60
  Deferred tier for agent scheduling GA (50% discount, queued off-peak; ADK v2.10+, Deep Research Agent);
  Deferred tier on Interactions API GA (24h target, 7-day state). Antigravity Automations page: Scheduled /
  Always-on / Paused (2026-11-06).
  Source: Agent Platform release notes; 9to5Google 2026-11-06.

- **P3-04 · Open protocols so workflows cross vendors** (2026) [reported] · tracks: 30/60
  A2A, MCP and AP2 underpin agent-to-agent and agent-to-tool flows; UCP builds on them for commerce.
  A2A v1.2 governance moved to the Linux Foundation at Cloud Next (April 2026) [verify on Google source].

- **P3-05 · Cross-cloud data without the egress tax** (2026-11-04) [confirmed] · tracks: 60
  Cross-cloud interconnect + caching for AWS and Azure GA with zero variable egress; talabat (Delivery Hero)
  cut data-movement cost ~40% federating Iceberg from S3 into BigQuery. AlloyDB for agents (preview).
  Source: Agentic Data Cloud post.

## On hold
- Event-driven "semantic trigger" launch specific to Workflow Builder: none dated found. Watch release notes.

## Retired
_(none yet)_
