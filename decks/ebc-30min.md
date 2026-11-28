---
track: 30-min · Core briefing
version: 2026-11-28
slides: 17 (cap 15–18)
compiled_from: narrative/pillars/*, narrative/context/*
---

# From AI pilots to an AI workforce
### Core briefing · Google Cloud · 28 November 2026

Note: ⚠ Audience assumed CIO staff + business leads (assumptions.md).

---

## The frame: 4 pillars

1. **Employees** becoming more productive (in-flow + headless)
2. **Agents** becoming employees (governance, identity, onboarding)
3. **Workflows** becoming intelligent, autonomous, automated
4. **Conditions of success**: lowest cost, lowest risk, highest accuracy

Note: Return to this slide as a navigator between sections.

---

## Why now: November 2026 in one slide

- Gemini 4 Neon **GA** inside Gemini Enterprise (Nov 18)
- Agent Identity OAuth **GA**; Agent Gateway reaches **GKE and other clouds** (Nov 11–13)
- BigQuery Graph and Spanner Omni **GA** in the Agentic Data Cloud (Nov 4)
- Gemini Robotics 2.5 on **real production lines** (Nov 10)

Note: All four from Google primary sources (release notes, Cloud blog, DeepMind blog).

---

## Pillar 1 · Employees: in-flow and headless

| In-flow | Headless |
|---|---|
| Gemini agent inside Gmail, Docs, Sheets, Slides, Chat, Calendar | Same agents via Agent Platform APIs, MCP, A2A |
| No new destination to adopt | Your portals, contact center, internal apps |

**~90% of the Fortune 100 use Gemini Enterprise · 100M+ seats sold**

Note: P1-01, P1-03 [verify vs 10-Q], P1-05.

---

## Pillar 1 · The Gemini agent and "coworker" agents

- Announced at Gemini at Work (Oct 8); works across the whole Workspace suite
- Coworker agents get their **own account, mailbox, calendar and directory entry**
- Orchestrates **Gemini and Claude** models with Smart Routing
- Industry editions: Financial Services and Legal in preview

Note: P1-01. GA status not confirmed by Google text; reported as private preview. Don't promise dates.

---

## Pillar 1 · Grounded across your whole estate

- **Microsoft 365** data store GA: SharePoint, OneDrive, Outlook, Teams, Entra (Nov 19)
- **~80+ third-party** data stores GA; Salesforce federated GA
- Gemini 4 Neon available to every user once the admin enables it

*"You don't have to move your content first."*

Note: P1-02, P1-04. ⚠ Assumes an M365-heavy customer.

---

## Pillar 2 · Agents become employees

**Hire → badge → manage → review → offboard**

| Onboarding | Identity | Governance |
|---|---|---|
| Sandbox, grounding, role scope | Attested identity per agent | Gateway, policy, registry, trace |

Note: The HR metaphor lands with business leaders; the next two slides are for IT and security.

---

## Pillar 2 · Identity: every action has a name on it

- Each agent has a **cryptographically attested identity**
- **3-legged OAuth via Agent Identity is GA** (Nov 13): agents act *as the signed-in user* on MCP servers,
  Google Cloud and third-party APIs
- Full attribution: which agent, on whose behalf, with which scope

Note: P2-01. Source: Gemini Enterprise release notes 2026-11-13.

---

## Pillar 2 · Governance in the network path, not the prompt

- **Agent Gateway**: the AI network firewall for all agent traffic
- Now on **GKE (preview)** and **EKS, AKS, OpenShift, bare metal (limited preview)**
- **Agent Registry** discovers agents across projects; semantic policies match user intent

Note: P2-02, P2-03. Cross-cloud gateway is free during limited preview.

---

## Pillar 3 · Workflows that run themselves

| More intelligent | More autonomous | More automated |
|---|---|---|
| Right model per step | Intelligence at the data layer | Event and semantic triggers |
| Gemini 4 family + routing | Agentic Data Cloud | Deferred tier, Automations |

Note: P3 overview.

---

## Pillar 3 · More intelligent: a model menu, not one model

- **Gemini 4** family in ~8 weeks: Argon, Carbon, Hydrogen, Neon
- **Neon**: 1M-token multimodal context, ~2x Carbon's speed, $3 / $15 per 1M tokens
- Gemini 3.x Flash tiers for high-volume, low-latency steps
- Smart Routing picks the right model, Gemini or Claude, per task

Note: P3-01. Specs reported by The Decoder (Nov 19). ⚠ Flagship ordering not confirmed; avoid "best model" claims.

---

## Pillar 3 · More autonomous: intelligence at the data layer

- **BigQuery Graph GA**: graph analytics on existing tables, no ETL
- **Spanner Omni GA**; Iceberg federation with Databricks, Snowflake, AWS Glue **GA**
- **Data Agent Kit GA**: data agents in VS Code, Claude Code, Antigravity via MCP
- Named: PayPal, Siemens, Telus, Vodafone, Walmart

Note: P3-02. Source: Google Cloud blog, Agentic Data Cloud, 2026-11-04.

---

## Pillar 3 · More automated: beyond the cron job

- Event- and intent-driven agent runs on Agent Platform
- **Deferred tier GA**: 50% off agent jobs that can wait for off-peak (Nov 16)
- Antigravity **Automations**: scheduled, always-on, paused (Nov 6)

Note: P3-03. Gap: no dedicated "semantic trigger" launch yet; watching release notes.

---

## Pillar 4 · Conditions of success

| Lowest cost | Lowest risk | Highest accuracy |
|---|---|---|
| Ironwood TPU GA; TPU 8i previewed | Wiz (closed Mar 11), multicloud | Knowledge Catalog: ~4x agent accuracy |
| BigQuery processing cost −50% in a year | Agent Gateway + Sandbox + Model Armor | 80+ grounded data sources |
| Per-agent real-time spend caps | Attested agent identity | Per-agent evals and tracing |

Note: P4-01…P4-04. 4x is a Google-internal benchmark; say so.

---

## Why Google's full stack wins

| | | | |
|---|---|---|---|
| **GCP** · +103% growth | **Wiz** · one security graph | **DeepMind** · Gemini 4 | **Data** · BigQuery, Spanner |
| **TPU** · own cost curve | **UCP** · commerce at consumer scale | **Antigravity** · agents that build | **Physical AI** · Robotics 2.5 |

Note: D1–D8. Pick the two that matter most to this customer and spend the time there.

---

## Momentum you can underwrite

- Google Cloud **$30.7B** quarter, **+103%** Y/Y, **36%** operating margin, **$560B+** backlog
- **1B+** Gemini app users; **~32B tokens/minute** across Google models
- Apptronik humanoids at **96%** kitting success at Mercedes-Benz

Note: D1-01, D3-02, D8-01. ⚠ Q3 figures from earnings coverage; verify against the 10-Q before external use.

---

## A 90-day path

1. **Days 0–30**: pick one workflow; stand up one agent with identity, gateway and a spend cap
2. **Days 31–60**: ground it in your data layer; measure accuracy and cost per task
3. **Days 61–90**: register it, govern it, scale to the next three workflows

**Ask:** a 60-minute architecture workshop with IT, data and security.

Note: ⚠ Tailor to account plan.
