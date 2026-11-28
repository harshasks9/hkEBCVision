---
track: 30-min · Core briefing
version: 2026-11-28 v0.3.0
slides: 18 (cap 15–18)
compiled_from: decks/src/slides.md via scripts/compile_decks.py (do not edit by hand)
---
<!-- id: open-title | layout: title | pillar: none -->
### Executive Briefing · Google Cloud · 28 November 2026
# The agentic enterprise.
From AI pilots to an AI workforce.

Note: Walk on in silence and let the title sit for three seconds. Then: "A year ago, every company in this room had an AI pilot. Next year, every company in this room will have an AI workforce. Today is about the difference between those two sentences."
---
<!-- id: open-leverage | layout: full | pillar: none -->
### Act I · The shift
# Every era gets a new kind of leverage. This one can act on its own.

```viz
{"type":"steps","items":[
 {"t":"Labor","s":"People who work for you","e":"Ancient"},
 {"t":"Capital","s":"Money that works for you","e":"Industrial"},
 {"t":"Code & media","s":"Copies at zero marginal cost","e":"Internet"},
 {"t":"Agents","s":"Software that decides and acts, around the clock","e":"Now"}],"hi":3}
```

Note: This is the Naval frame. "Labor needs permission. Capital needs permission. Code and media gave us permissionless leverage, but it still waited for a human to click. Agents don't wait. That's why this is not another IT cycle. It's a new kind of leverage, and leverage compounds for whoever deploys it first, safely."
---
<!-- id: open-why-now | layout: full | pillar: none | proof: P2-01,P2-02,P3-02,P1-02,D8-01 -->
### Why now
# November 2026: the month agents got a badge, a firewall and a model menu.

```viz
{"type":"timeline","start":"2026-11-01","end":"2026-11-30","items":[
 {"d":"2026-11-04","t":"BigQuery Graph & Spanner Omni GA","p":"P3"},
 {"d":"2026-11-06","t":"Antigravity Remote Agents","p":"P3"},
 {"d":"2026-11-10","t":"Gemini Robotics 2.5","p":"stack"},
 {"d":"2026-11-11","t":"Cross-cloud Agent Gateway","p":"P2"},
 {"d":"2026-11-13","t":"Agent Identity OAuth GA","p":"P2"},
 {"d":"2026-11-16","t":"Deferred tier GA: 50% off","p":"P4"},
 {"d":"2026-11-18","t":"Gemini 4 Neon GA in Gemini Enterprise","p":"P1"},
 {"d":"2026-11-19","t":"Microsoft 365 data store GA","p":"P1"}]}
```

Note: Kurian's move: let the ship log make the argument. "Eight launches in four weeks, every one of them generally available or in customers' hands. This isn't a roadmap slide. This is what shipped this month." Sources: Gemini Enterprise and Agent Platform release notes, Google Cloud blog, DeepMind blog.
---
<!-- id: open-shift-three | layout: full | pillar: none -->
### The framework
# Three shifts. One set of guardrails.

```viz
{"type":"pillars","cols":[
 {"p":"P1","n":"1","t":"Employees become more productive","v":["In-flow experience","Headless experience"]},
 {"p":"P2","n":"2","t":"Agents become employees","v":["Governance","Identity","Onboarding"]},
 {"p":"P3","n":"3","t":"Workflows run themselves","v":["More intelligent","More autonomous","More automated"]}],
 "base":{"p":"P4","n":"4","t":"Conditions of success","v":["Lowest cost","Lowest risk","Highest accuracy"]}}
```

Note: Jobs' rule of three, plus the floor everything stands on. "Three shifts are happening at the same time. Your people get a colleague. Agents join your org chart. Your workflows start running themselves. And none of it matters unless it's cheap, safe and right. That's the whole talk. Everything else is proof."
---
<!-- id: p1-summary | layout: split | pillar: P1 | proof: P1-01,P1-05 -->
### Pillar 1 · Employees become more productive
# The best interface is the one you already use.
In-flow where people work. Headless everywhere else. One agent, one governance model.

```viz
{"type":"dual","core":"Gemini agent","left":{"t":"In-flow","i":["Gmail","Docs","Sheets","Slides","Chat","Calendar","Drive"]},"right":{"t":"Headless","i":["Your portals","Contact center","Mobile apps","Agent Platform API","MCP · A2A"]}}
```

Note: "Adoption doesn't fail because AI isn't smart. It fails because it's somewhere else. A new tab is a new habit, and habits are expensive. So we put the intelligence in the thread, the doc, the meeting, and expose the exact same agent as an API for every surface you build." Proof: Gemini agent announced Oct 8 at Gemini at Work 2026.
---
<!-- id: p1-agent | layout: split | pillar: P1 | proof: P1-01 -->
### P1 · In-flow
# Not a chatbot in the corner. A colleague in the thread.
- Works across all of Workspace in one context
- Coworker agents get their **own account, mailbox, calendar and directory entry**
- Orchestrates **Gemini and Claude** with Smart Routing
- Financial Services and Legal editions in preview

```viz
{"type":"hub","p":"P1","core":"Gemini agent","sub":"one context","i":[{"t":"Gmail"},{"t":"Docs"},{"t":"Sheets"},{"t":"Slides"},{"t":"Chat"},{"t":"Calendar"},{"t":"Drive"},{"t":"Meet"}]}
```

Note: "The agent sees what you see, across mail, files and calendar, so you never copy-paste context again. And when an agent becomes a coworker, it gets what every coworker gets: a name, a mailbox, a calendar and a line in the directory." Status: reported as private preview; do not commit to GA dates. Source: Google Cloud blog, Gemini at Work 2026 (Oct 8).
---
<!-- id: p1-estate | layout: split | pillar: P1 | proof: P1-04,P1-02 -->
### P1 · Grounded in your whole estate
# You don't move your content to the AI. The AI comes to your content.
- **Microsoft 365** data store GA: SharePoint, OneDrive, Outlook, Teams, Entra (Nov 19)
- **Salesforce** federated store GA (Nov 3)
- About **82** third-party data stores moved to GA (Nov 20)

```viz
{"type":"units","n":82,"label":"third-party data stores now GA in Gemini Enterprise","hi":[{"k":0,"t":"Microsoft 365"},{"k":1,"t":"Salesforce"},{"k":2,"t":"SharePoint"},{"k":3,"t":"ServiceNow"}],"p":"P1"}
```

Note: For an M365-heavy customer, this is the objection-killer. "You're a Microsoft shop? Good. So is our agent. SharePoint, OneDrive, Outlook, Teams and Entra groups, GA as of last week, with GCC support." ⚠ ServiceNow is shown as one example of the ~82; confirm it's on the GA list for this customer's connectors before naming it aloud. Source: Gemini Enterprise release notes, Nov 3, 19 and 20.
---
<!-- id: p2-lifecycle | layout: full | pillar: P2 | proof: P2-01,P2-02,P2-05 -->
### Pillar 2 · Agents become employees
# Hire your agents the way you hire your people.

```viz
{"type":"cycle","p":"P2","core":"The agent lifecycle","items":[
 {"t":"Hire","s":"Agent Sandbox, own network boundary"},
 {"t":"Badge","s":"Attested Agent Identity"},
 {"t":"Onboard","s":"Grounding, role scope, readiness evals"},
 {"t":"Manage","s":"Agent Gateway + semantic policy"},
 {"t":"Review","s":"Per-agent traces, latency, errors"},
 {"t":"Offboard","s":"Registry: revoke, retire, audit"}]}
```

Note: The HR metaphor is what makes this land with business leaders. "Nobody walks into your building without a badge. Nobody gets the keys to finance on day one. Everyone has a manager and a performance review, and when they leave, access goes with them. Your agents deserve exactly the same discipline, and now there's a platform that enforces it."
---
<!-- id: p2-idcard | layout: split | pillar: P2 | proof: P2-01 -->
### P2 · Agent Identity
# Every action has a name on it.
Each agent carries a **cryptographically attested identity**. With 3-legged OAuth (GA, Nov 13) it acts **as the signed-in user**, never as a shared super-account.

```viz
{"type":"idcard","name":"Claims-Triage-Agent","role":"Coworker agent · Operations","fields":[["Identity","Attested · Agent Identity"],["Acts for","Signed-in user (3-legged OAuth)"],["Scope","claims.read · policy.read · email.draft"],["Reports to","ops-agents@ (registry owner)"],["Egress","Agent Gateway only"],["Status","Active · reviewed weekly"]],"footer":"Illustrative example"}
```

Note: "The question every CISO asks is: when an agent does something, who did it? Now the answer is precise: this agent, on behalf of this person, with this scope, through this gateway." Source: Gemini Enterprise release notes, Nov 13 (Agent Identity auth manager, 3LO GA). The card is an illustrative example, not a customer artifact.
---
<!-- id: p2-gateway | layout: full | pillar: P2 | proof: P2-02 -->
### P2 · Agent Governance
# One checkpoint for every agent, on every cloud.

```viz
{"type":"flow","lanes":[
 {"t":"Agents run anywhere","i":["Google Cloud (Agent Runtime)","GKE · Preview","AWS EKS · Limited preview","Azure AKS · Limited preview","OpenShift / bare metal"]},
 {"t":"Agent Gateway","i":["Identity check","Semantic policy & intent match","Model Armor","Logs + Cloud Trace"],"hi":1},
 {"t":"Reach tools & data","i":["MCP servers (VPC, static IP · GA)","Google Cloud APIs","SaaS & third-party APIs","Other agents (A2A)"]}],"p":"P2"}
```

Note: "Governance in a prompt is a suggestion. Governance in the network path is a law. Every agent call goes through one gateway, and that now includes agents running on AWS and Azure." Status: GKE preview Nov 12; cross-cloud limited preview Nov 11, free during preview; VPC + static IP for MCP GA Oct 27. Source: Agent Platform release notes.
---
<!-- id: p3-summary | layout: full | pillar: P3 | proof: P3-01,P3-02,P3-03 -->
### Pillar 3 · Workflows run themselves
# The right model. Your context. Triggered by meaning.

```viz
{"type":"columns","p":"P3","cols":[
 {"t":"More intelligent","big":"4","bigl":"Gemini 4 models in ~8 weeks","i":["Frontier reasoning","Reliable tool calling","Smart Routing per task"]},
 {"t":"More autonomous","big":"0","bigl":"ETL to graph your data (BigQuery Graph)","i":["Intelligence at the data layer","Semantic models in Knowledge Catalog","Federation, not migration"]},
 {"t":"More automated","big":"50%","bigl":"off agent jobs that can wait","i":["Event and intent triggers","Deferred tier GA","Always-on remote agents"]}]}
```

Note: "Intelligence without context is a smart stranger. Context without automation is a smart assistant waiting for instructions. You need all three: the right model for each step, grounded in your data, kicked off by what happens in your business, not by a clock."
---
<!-- id: p3-data | layout: split | pillar: P3 | proof: P3-02,D4-01 -->
### P3 · More autonomous
# Agents get smart where your data lives.
Agentic Data Cloud update, Nov 4. All **GA**: BigQuery Graph · Spanner Omni · Iceberg federation with Databricks, Snowflake, AWS Glue · Data Agent Kit.

```viz
{"type":"hub","p":"P3","core":"Your data, in place","sub":"no migration","i":[{"t":"BigQuery Graph"},{"t":"Spanner Omni"},{"t":"Knowledge Catalog"},{"t":"Iceberg: Databricks"},{"t":"Iceberg: Snowflake"},{"t":"AWS Glue"},{"t":"Data Agent Kit"},{"t":"AlloyDB for agents"}]}
```

Note: "Every vendor will tell you their model is smart. The question is whether it understands *your* business: your customers, your products, your definitions of revenue. That understanding lives in the data layer, so that's where we put the intelligence." Named customers: PayPal, Siemens, Telus, Vodafone, Walmart. Source: Google Cloud blog, Nov 4.
---
<!-- id: p3-semantics | layout: split | pillar: P3 | proof: P4-04,D4-02 -->
### P3 · Semantics
# Meaning beats more tokens.
Knowledge Catalog semantic models (GA) teach agents your business definitions, across BigQuery, LookML, Databricks, Snowflake, dbt and SAP.

```viz
{"type":"compare","p":"P3","a":"Without semantics","b":"With Knowledge Catalog","items":[
 {"l":"Agent accuracy","a":1,"b":4,"fa":"1×","fb":"~4×","max":4},
 {"l":"Tokens per answer","a":100,"b":25,"fa":"100","fb":"25","max":100},
 {"l":"Latency","a":100,"b":67,"fa":"100","fb":"67","max":100}],"foot":"Google internal benchmark, Nov 2026. Indexed to 100 without semantics."}
```

Note: "Four times more accurate, using a quarter of the tokens. That's the whole economics of enterprise AI in one sentence: meaning is cheaper than brute force." Always say "Google's internal benchmark".
---
<!-- id: p4-triangle | layout: full | pillar: P4 | proof: P4-01,P4-02,P4-04 -->
### Pillar 4 · Conditions of success
# Cheap. Safe. Right. Don't pick two.

```viz
{"type":"triangle","items":[
 {"t":"Lowest cost","i":["Own TPU silicon","Deferred tier: −50%","Per-agent spend caps"]},
 {"t":"Lowest risk","i":["Wiz across every cloud","Agent Gateway + Sandbox","Attested identity"]},
 {"t":"Highest accuracy","i":["Semantic grounding (~4×)","80+ GA data sources","Per-agent evals & traces"]}],"core":"Pillars 1–3 ship only inside this triangle"}
```

Note: "Every AI vendor makes you choose. Cheap and risky. Safe and slow. Accurate and expensive. The reason we don't make you choose is that we own the chip, the security graph and the data layer, the three things that decide cost, risk and accuracy."
---
<!-- id: stack-8 | layout: full | pillar: stack | proof: D1-01,D2-01,D3-01,D4-01,D5-01,D6-01,D7-01,D8-01 -->
### Why Google
# Eight advantages. One company.

```viz
{"type":"grid8","items":[
 {"id":"D1","t":"Google Cloud","s":"+103% growth, $560B+ backlog","p":"P4","g":"cloud","v":1},
 {"id":"D2","t":"Wiz","s":"One security graph, every cloud","p":"P4","g":"shield"},
 {"id":"D3","t":"DeepMind","s":"4 Gemini 4 models in ~8 weeks","p":"P3","g":"spark"},
 {"id":"D4","t":"Data platform","s":"Intelligence where data lives","p":"P3","g":"db"},
 {"id":"D5","t":"TPU","s":"Own silicon, own cost curve","p":"P4","g":"chip"},
 {"id":"D6","t":"Consumer scale & UCP","s":"1B+ users harden the models","p":"P1","g":"cart","v":1},
 {"id":"D7","t":"Antigravity","s":"Agents that build and ship","p":"P3","g":"code"},
 {"id":"D8","t":"Physical AI","s":"Robots on production lines","p":"P3","g":"robot"}]}
```

Note: "Others have some of these. Nobody else has all eight under one roof, and the compounding comes from them working together: consumer scale trains the models, the models run on our chips, the chips are secured by Wiz, and the data platform makes all of it accurate." In the 15-min track, stop here on D1 and D3, then go straight to the close.
---
<!-- id: open-scale | layout: full | pillar: stack | proof: P1-03,D1-01,D3-02 -->
### Momentum you can underwrite
# This is not a science project. It's the fastest-scaling platform in enterprise software.

```viz
{"type":"stats","items":[
 {"n":"1B+","l":"Gemini app monthly users","p":"P1","v":1},
 {"n":"32B","l":"tokens processed per minute","p":"P3","v":1},
 {"n":"~90%","l":"of the Fortune 100 use Gemini Enterprise","p":"P2","v":1,"pct":90},
 {"n":"+103%","l":"Google Cloud revenue growth, Q3 2026","p":"P4","v":1}]}
```

Note: Say each number, then pause. Don't explain them. "One billion people. Thirty-two billion tokens a minute. Nine out of ten of the Fortune 100. Cloud doubling year on year." Then: "Scale is how models get good and how costs come down. You inherit both." † Q3 2026 figures from earnings-call coverage; verify against the 10-Q before external use.
---
<!-- id: physical | layout: split | pillar: stack | proof: D8-01,D8-02 -->
### One more thing
# Physical AI. Agents with hands.
**Gemini Robotics 2.5** (Nov 10), Google's most capable vision-language-action model. Apptronik's Apollo 2 humanoid on **Mercedes-Benz** lines in Kecskemét and Sindelfingen.

```viz
{"type":"stats","cols":1,"items":[
 {"n":"96%","l":"success on automotive kitting at Mercedes-Benz","p":"P3","pct":96},
 {"n":"+30–100%","l":"higher task success across 200 tasks","p":"P1"},
 {"n":"20–30%","l":"faster task completion","p":"P4"}]}
```

Note: Jobs pause. Walk to center stage. "One more thing." Wait. "Everything we've talked about today happens on a screen. But most of the world's work doesn't." Then the numbers. Close with: "The same models that read your contracts are now sorting parts on a production line." Status: rolling out to robotics partners only; no general API.
---
<!-- id: close-path | layout: full | pillar: none -->
### The path
# Start with one workflow. Give it one agent with a badge. Measure it in 30 days.

```viz
{"type":"roadmap","items":[
 {"t":"Days 0–30","h":"Hire one agent","i":["Pick one high-volume workflow","Agent Identity + Gateway + spend cap","Baseline cost and accuracy"]},
 {"t":"Days 31–60","h":"Ground it","i":["Connect M365 / Salesforce / BigQuery","Add Knowledge Catalog semantics","Measure accuracy and cost per task"]},
 {"t":"Days 61–90","h":"Scale it","i":["Register and govern","Three more workflows","Executive readout"]}]}
```

Note: "You don't need an AI strategy deck. You need one agent in production with a badge, a budget and a scorecard. Ninety days from now, you'll have a workforce plan instead of a pilot." ⚠ Tailor the ask to the account plan. Default: a 60-minute architecture workshop with IT, data and security.
