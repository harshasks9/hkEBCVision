---
pillar: P4
title: Conditions of Success (Enterprise Guardrails)
updated: 2026-11-28 (v0.2.0)
budget: 5 live proof points (at least one each for Cost, Risk, Accuracy)
---

# P4 · Conditions of Success

**Signature line (keynote):** "Cheap. Safe. Right. Don't pick two."

**One-line takeaway (15-min):** Pillars 1–3 only count if they ship at the lowest cost, lowest risk and
highest accuracy, and Google owns the chip, the security graph and the data layer that decide all three.

**Customer question it answers:** "What will this cost at scale, can I trust it, and can I prove it's right?"

## Lowest Cost
- **P4-01 · Vertically integrated cost curve** [confirmed + reported] · tracks: 15/30/60
  Ironwood TPU (7th gen) GA since April 2026: 4.6 PFLOPS/chip, 192 GiB HBM, 9,216-chip superpods. TPU 8t
  (training) and 8i (inference) on TSMC 2nm previewed; Google claims 8i gives 80% better price-performance.
  BigQuery query processing cost down >50% and queries >40% faster over the past year (2026-11-04).
  Deferred tier: 50% off agent jobs that can wait (2026-11-16). Real-time spend caps in Cloud Billing pause an
  agent when a cap triggers (2026-10-08).
  *Say it:* "We control the silicon, so the cost curve bends in your favor, and you can cap it per agent."

## Lowest Risk
- **P4-02 · Wiz + Google security as one posture** (Wiz closed 2026-03-11) [confirmed close; reported adoption] · tracks: 15/30/60
  Wiz stays multicloud (AWS, Azure, OCI). >95% of Wiz customers adopting its AI features (Q3 call); named
  customers Banorte, Jack Henry, AT&T. Agent Gateway extends policy to agent traffic, including off-Google.
  Sources: https://www.securityweek.com/wiz-joins-google-cloud-as-landmark-acquisition-closes/ ; Q3 call coverage.
  ⚠ Deal value reported as $32B (SecurityWeek) vs $29.5B (one earnings analysis). Say "Wiz" and skip the number.

- **P4-03 · Deterministic boundaries for agents** (Oct–Nov 2026) [confirmed] · tracks: 30/60
  Agent Sandbox (own network boundary), Agent Gateway default path, VPC Service Controls with semantic
  governance (preview), Model Armor; Gemini 4 Neon model card reports 100% blocking of indirect prompt
  injections on Gray-Swan [reported].

## Highest Accuracy
- **P4-04 · Grounded in semantics, not just documents** (2026-11-04) [confirmed, vendor benchmark] · tracks: 30/60
  Knowledge Catalog semantic models: agents ~4x more accurate, up to 33% lower latency, up to 75% fewer tokens
  (Google-internal benchmark). Grounding across 80+ GA third-party data stores incl. Microsoft 365.

- **P4-05 · Continuous evals and verifiable outputs** [confirmed capability; no Nov launch] · tracks: 60
  Per-agent latency/error dashboards, inference logging, Cloud Trace on Agent Gateway; Gen AI evaluation
  service in the Agent Platform. ⚠ Need a customer proof point.

## Retired
_(none yet)_
