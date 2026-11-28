---
pillar: P2
title: Agents Becoming Employees
updated: 2026-11-28 (v0.2.0)
budget: 5 live proof points
---

# P2 · Agents Becoming Employees

**Signature line (keynote):** "Hire your agents the way you hire your people."

**One-line takeaway (15-min):** Treat every agent like a new hire: it gets an identity, a badge with scoped
access, a manager, a performance review and an exit interview, and Google runs that lifecycle as platform.

**Customer question it answers:** "If agents act on our behalf, who is accountable and how do we stop one?"

## Execution vector: Agent Governance
Policy, guardrails, observability and lifecycle control, enforced in the network path, not in a prompt.

## Execution vector: Agent Identity
First-class identity per agent, scoped permissions, attribution of every action to agent or user.

## Execution vector: Onboarding
Provisioning, grounding in org context, role scoping and readiness evals before an agent goes live.

## Live proof points
- **P2-01 · Agents get a real identity** (2026-10-08 keynote; 2026-11-13 GA feature) [confirmed] · tracks: 15/30/60
  Each agent carries a cryptographically attested identity. Coworker agents receive their own Workspace
  account and directory presence. 3-legged OAuth through the Agent Identity auth manager is GA (2026-11-13):
  agents call MCP servers, Google Cloud and third-party APIs *as the signed-in user*, so every action is
  attributable. Sources: Google blog (Gemini at Work 2026); Gemini Enterprise release notes.
  *Say it:* "Every agent action has a name on it: the agent's, and the human it acted for."

- **P2-02 · Agent Gateway = the AI network firewall** (Nov 2026) [confirmed] · tracks: 30/60
  All agent traffic passes through Agent Gateway. Gateway for GKE in preview (2026-11-12); cross-cloud gateway
  for EKS, AKS, OpenShift and bare metal in limited preview, free during preview (2026-11-11); VPC
  connectivity + static-IP egress for custom MCP servers GA (2026-10-27).
  Source: https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes
  *Say it:* "Governance that works on agents running in AWS and Azure too, not just ours."

- **P2-03 · Agent Registry + cross-project governance** (2026-11-10) [confirmed] · tracks: 30/60
  A management project's Agent Registry discovers agents across member projects (Resource Manager
  boundary with AGENT_MANAGEMENT); semantic governance policies with user-intent matching on by default
  (2026-10-26); custom denial messages. This is the HR system of record for agents.
  Source: Agent Platform release notes.

- **P2-04 · Semantic governance stops intent hijacking** (2026-11-24) [verify] · tracks: 60
  Reported AgentDojo prompt-injection test: attack success cut from 48.7% to 0.9% with semantic governance
  policies. Vendor-cited via commentary; confirm on a Google page before using the number.
  Lead: https://www.beri.net/ (article 2026-11-24)

- **P2-05 · Observability for the agent workforce** (Sep–Oct 2026) [confirmed, from release-note summary] · tracks: 60
  Latency and error-rate views per agent (GA 2026-09-03); inference request metadata logging (GA 2026-10-30);
  Cloud Trace integration with Agent Gateway (preview). Onboarding pattern: Agent Sandbox with its own
  network boundary before production.

## Gaps to fill
- Onboarding/readiness evals: no dated Nov 2026 launch found yet. Use Agent Sandbox + Gen AI evaluation
  story generically until a specific announcement lands. ⚠ Ask Harsha for a customer example.

## Retired
_(none yet)_
