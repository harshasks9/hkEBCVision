---
track: 60-min · Deep-dive workshop
version: 2026-11-28
slides: 30 (cap 28–32)
compiled_from: narrative/pillars/*, narrative/context/*
---

# From AI pilots to an AI workforce
### Deep-dive workshop · Google Cloud · 28 November 2026

Note: ⚠ Audience assumed architects, CISO and data leaders alongside the CIO (assumptions.md).

---

## How we'll use the hour

1. The frame: 4 pillars (5 min)
2. Pillars 1–3 in depth, with architecture (30 min)
3. Pillar 4: cost, risk, accuracy (10 min)
4. The full Google stack and where it is going (10 min)
5. Your 90-day path (5 min)

---

## Three shifts, one set of guardrails

1. **Employees** get a colleague inside every tool
2. **Agents** join the org chart
3. **Workflows** run themselves
4. …at the **lowest cost, lowest risk, highest accuracy**

---

## Why now: November 2026

- Gemini 4 Neon **GA** in Gemini Enterprise (Nov 18)
- Agent Identity OAuth **GA** (Nov 13); Agent Gateway on GKE (Nov 12) and other clouds (Nov 11)
- Agentic Data Cloud: BigQuery Graph, Spanner Omni, Iceberg federation **GA** (Nov 4)
- Gemini Robotics 2.5 in Mercedes-Benz plants (Nov 10); Antigravity Remote Agents (Nov 6)

---

## Reference architecture

```
 Surfaces      Workspace (in-flow)  ·  your apps / portals / contact center (headless)
 Agents        Gemini agent · coworker agents · ADK custom agents · partner agents (A2A)
 Control       Agent Identity · Agent Registry · Agent Gateway · semantic policy · Model Armor
 Models        Gemini 4 (Argon/Carbon/Hydrogen/Neon) · Gemini 3.x Flash · Claude · 200+ Model Garden
 Context       Agentic Data Cloud: BigQuery · Spanner · AlloyDB · Knowledge Catalog · 80+ connectors
 Security      Wiz (multicloud posture) · Security Command Center · VPC-SC
 Compute       Ironwood TPU · GPUs · deferred tier
```

Note: Walk top to bottom; each later slide zooms into one layer.

---

## Pillar 1 · Employees: in-flow and headless

| In-flow | Headless |
|---|---|
| Inside Gmail, Docs, Sheets, Slides, Chat, Calendar | Agent Platform APIs, MCP, A2A |
| Zero new destination | Any surface you own |

~90% of Fortune 100 on Gemini Enterprise · 100M+ seats sold (Q3 2026)

Note: P1-03 [verify vs 10-Q].

---

## P1 · In-flow: the Gemini agent in Workspace

- Announced Oct 8 at Gemini at Work 2026
- Works across mail, files, docs, sheets, slides, chat and calendar in one context
- Orchestrates Gemini **and Claude** models; Smart Routing per task
- Financial Services and Legal editions in preview; Government, Healthcare, Retail coming

Note: P1-01. Reported as private preview; don't commit dates.

---

## P1 · Coworker agents: a seat on the team

- Their own Workspace **account, mailbox, calendar and directory entry**
- Act under **their own identity**, so actions are attributable
- Shared like a colleague: @-mention, delegate, review

Note: P1-01 / P2-01 bridge. Good moment to preview Pillar 2.

---

## P1 · Headless: one agent, every surface

- Build once in Workflow Builder or ADK, call from any app
- Canvas generates single-page HTML apps (GA, Nov 18)
- MCP and A2A so your agents talk to tools and other vendors' agents

Note: P1-05.

---

## P1 · Grounded across your estate

- **Microsoft 365** GA: SharePoint, OneDrive, Outlook, Teams, Entra users and groups (Nov 19)
- **~80+** third-party data stores GA (Nov 20); **Salesforce** federated GA (Nov 3)
- GCC supported; GCC High / DoD with your own Entra app

Note: P1-04. ⚠ Assumes M365-heavy customer.

---

## Pillar 2 · Agents become employees

**Hire → badge → manage → review → offboard**

| Onboarding | Identity | Governance |
|---|---|---|
| Sandbox, grounding, role scope, readiness evals | Attested identity, scoped OAuth | Gateway, registry, semantic policy, trace |

---

## P2 · Agent Identity

- Cryptographically attested identity per agent
- **3-legged OAuth via the Agent Identity auth manager: GA** (Nov 13)
- Agents call MCP servers, Google Cloud and third-party APIs *as the signed-in user*
- Every action attributable to agent + human principal

Note: P2-01. Gemini Enterprise release notes.

---

## P2 · Agent Gateway: the AI network firewall

- All agent traffic passes through one policy point
- **GKE**: preview (Nov 12) · **EKS / AKS / OpenShift / bare metal**: limited preview, free (Nov 11)
- VPC connectivity + static-IP egress for custom MCP servers: GA (Oct 27)
- Logs and traces to Cloud Logging and Cloud Trace

Note: P2-02. The cross-cloud gateway is the "we govern agents wherever they run" proof.

---

## P2 · Agent Registry: the system of record

- One registry discovers agents across projects (cross-project governance, Nov 10)
- Semantic governance policies with **user-intent matching** on by default
- Custom denial messages; VPC Service Controls integration (preview)

Note: P2-03. ⚠ AgentDojo 48.7% → 0.9% injection-success figure on hold until confirmed on a Google page (P2-04).

---

## P2 · Onboarding and observability

- **Agent Sandbox** with its own network boundary before production
- Per-agent **latency and error** dashboards (GA); inference request logging (GA)
- Cloud Trace on Agent Gateway (preview)
- Readiness evals via the Agent Platform evaluation service

Note: P2-05. ⚠ Need a customer onboarding story.

---

## Pillar 3 · Workflows that run themselves

| More intelligent | More autonomous | More automated |
|---|---|---|
| Frontier models, tool calling, routing | Grounded at the data layer | Event + semantic triggers |

---

## P3 · More intelligent: the Gemini 4 family

| Model | Status | Positioning (reported) |
|---|---|---|
| Argon | Limited preview (Sep 30) | Frontier; leads agentic robotics evals |
| Carbon | Available (Oct) | $4 / $20 per 1M tokens after promo |
| Hydrogen | Nov | Reported to outscore Argon on some tests |
| Neon | **GA in Gemini Enterprise** (Nov 18) | 1M context, ~110 tok/s, $3 / $15 |

Note: P3-01. ⚠ Ordering and specs from secondary reporting; confirm before quoting benchmarks.

---

## P3 · More autonomous: the Agentic Data Cloud

- **BigQuery Graph GA**: petabyte-scale graph analytics on existing tables, zero ETL
- **Spanner Omni GA** · **Iceberg federation GA** (Databricks Unity, Snowflake Horizon, AWS Glue)
- **Data Agent Kit GA**: data agents in VS Code, Claude Code, Antigravity via MCP
- Customers: PayPal, Siemens, Telus, Vodafone, Walmart

Note: P3-02. Google Cloud blog 2026-11-04.

---

## P3 · Semantics make agents accurate

- Knowledge Catalog semantic models **GA** across BigQuery, LookML, Databricks, Snowflake, dbt, SAP
- Google-internal: **~4x** agent accuracy, **up to 75%** fewer tokens, **up to 33%** lower latency
- Self-learning enrichment in preview

Note: P4-04 / D4-02. Vendor benchmark; label it as such.

---

## P3 · More automated: beyond the cron job

- Event- and intent-driven agent execution on Agent Platform
- **Deferred tier GA** (Nov 16): 50% off, queued off-peak; 24h target, 7-day state
- Antigravity **Automations**: scheduled, always-on, paused (Nov 6)
- Remote Agents keep running in the cloud with the laptop closed

Note: P3-03, D7-01.

---

## P3 · Open and cross-cloud by design

- **A2A, MCP, AP2** for agent-to-agent and agent-to-tool flows
- Cross-cloud interconnect + caching for AWS and Azure, **zero variable egress** (GA)
- talabat (Delivery Hero): **~40%** lower data-movement cost federating S3 Iceberg into BigQuery

Note: P3-04, P3-05. A2A Linux Foundation move [verify].

---

## Pillar 4 · Lowest cost

- **Ironwood TPU GA**: 4.6 PFLOPS/chip, 9,216-chip superpods; TPU 8t / 8i on 2nm previewed
- BigQuery: queries **>40% faster**, processing cost **>50% lower** in a year
- **Deferred tier**: 50% off · **real-time spend caps** pause an agent at its budget

Note: P4-01. TPU 8i "80% better price-performance" is Google's claim.

---

## Pillar 4 · Lowest risk

- **Wiz** joined Google Cloud (closed Mar 11, 2026); still protects AWS, Azure, OCI
- **>95%** of Wiz customers adopting AI features (Banorte, Jack Henry, AT&T)
- Agent Gateway + Sandbox + Model Armor + VPC-SC = deterministic boundaries for agents
- Gemini 4 Neon model card: indirect prompt-injection blocking on Gray-Swan [reported]

Note: P4-02, P4-03. Skip the deal value (sources disagree).

---

## Pillar 4 · Highest accuracy

- Grounding in **semantics** (Knowledge Catalog), not just documents
- **80+** GA enterprise data sources including Microsoft 365 and Salesforce
- Continuous evals, per-agent quality dashboards and traceability

Note: P4-04, P4-05. ⚠ Need a customer accuracy proof point.

---

## The stack · GCP and TPUs (D1, D5)

- Google Cloud Q3 2026: **$30.7B**, **+103%**, **36.2%** margin, **$560.8B** backlog
- ~75% of Cloud customers use at least one AI product
- ~100 TPU customers; Anthropic committed to up to **1M TPUs**

Note: D1-01, D5-02. ⚠ Verify Q3 figures against the 10-Q.

---

## The stack · DeepMind and Data (D3, D4)

- Four Gemini 4 models in ~8 weeks: research-to-product velocity
- **~32B tokens/minute** across Google's models; ~500 customers past 1T tokens each
- Data layer and models co-designed: Knowledge Catalog on by default in Gemini (preview)

Note: D3-01, D3-02, D4-01.

---

## The stack · Consumer scale and UCP (D6)

- **Universal Commerce Protocol**: open standard for agentic commerce (Jan 2026)
- Co-developed with Shopify, Etsy, Wayfair, Target, Walmart; Visa, Mastercard, Stripe, AmEx, Adyen endorse
- Powers checkout in AI Mode and the Gemini app; built on A2A, AP2, MCP
- **1B+** Gemini users harden the models enterprises get

Note: D6-01, D6-02. ⚠ Later 2026 UCP expansions not verified.

---

## The stack · Antigravity harness (D7)

- Antigravity 2.0 (May): multi-agent desktop app, CLI, SDK
- v2.29 (Nov 6): **Remote Agents** from a GitHub repo or Drive folder; Voice Mode; Automations
- Gemini Code Assist bundled entitlement ends **Mar 31, 2027**; Antigravity is the successor

Note: D7-01, D7-02. Migration conversation for Code Assist customers.

---

## The stack · Physical AI (D8)

- **Gemini Robotics 2.5** (Nov 10): Google's most capable vision-language-action model
- 200-task eval: **30–100%** higher success, **20–30%** faster
- Apptronik Apollo 2 at Mercedes-Benz: **96%** kitting success
- Open-sourced ASIMOV-Jailbreak safety benchmark; rolling out to robotics partners

Note: D8-01, D8-02.

---

## Your 90-day path

1. **Days 0–30**: one workflow, one agent, identity + gateway + spend cap
2. **Days 31–60**: ground in your data layer; measure accuracy and cost per task
3. **Days 61–90**: register, govern and scale to three more workflows

**Workshop outputs today:** target workflow · governance owner · data sources · success metric

Note: ⚠ Tailor to account plan.
