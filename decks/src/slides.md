---
library: EBC slide library
version: 2026-11-28 v0.3.0
voice: narrative/context/style.md
compiled_by: scripts/compile_decks.py (track lists in decks/src/tracks.json)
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
<!-- id: p1-headless | layout: full | pillar: P1 | proof: P1-05 -->
### P1 · Headless
# Build the agent once. Call it from anywhere.

```viz
{"type":"flow","lanes":[
 {"t":"Build","i":["Workflow Builder","Agent Development Kit","Canvas (HTML apps, GA)"]},
 {"t":"Run & govern","i":["Gemini Enterprise Agent Platform","Agent Identity · Gateway · Registry"],"hi":1},
 {"t":"Surface","i":["Workspace","Customer portal","Contact center","Mobile app","Partner agents via A2A"]}],"p":"P1"}
```

Note: "In-flow wins the employee. Headless wins the enterprise. The same agent, with the same identity and the same guardrails, shows up in Workspace, your portal, your contact center, and inside a partner's agent over A2A. You build once and govern once."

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
<!-- id: p2-registry | layout: split | pillar: P2 | proof: P2-03,P2-04 -->
### P2 · Agent Registry
# You can't govern what you can't count.
One registry in a management project discovers every agent across member projects (Nov 10). Semantic policies match **user intent**, on by default.

```viz
{"type":"hier","p":"P2","root":{"t":"Management project","s":"Agent Registry · policies · audit"},"kids":[
 {"t":"Finance project","i":["Close agent","AP agent"]},
 {"t":"Ops project","i":["Claims agent","Scheduling agent"]},
 {"t":"Sales project","i":["Quote agent","Renewal agent"]}]}
```

Note: "The first governance question isn't 'is this agent safe?' It's 'how many agents do we have?' Most companies can't answer that today. The registry answers it across every project." ⚠ The reported AgentDojo result (prompt-injection success cut from 48.7% to 0.9%) is still on hold; don't quote it until it's confirmed on a Google page.

---
<!-- id: p2-observe | layout: split | pillar: P2 | proof: P2-05 -->
### P2 · Onboarding & observability
# Trust is a dashboard, not a feeling.
What's shipped for watching the agent workforce, with status and date.

```viz
{"type":"board","p":"P2","rows":[
 {"t":"Per-agent latency & error views","st":"GA","d":"Sep 3"},
 {"t":"Inference request metadata logging","st":"GA","d":"Oct 30"},
 {"t":"VPC + static IP egress for MCP","st":"GA","d":"Oct 27"},
 {"t":"Agent Identity 3-legged OAuth","st":"GA","d":"Nov 13"},
 {"t":"Cross-project governance","st":"New","d":"Nov 10"},
 {"t":"Agent Gateway on GKE","st":"Preview","d":"Nov 12"},
 {"t":"Cross-cloud Agent Gateway","st":"Limited","d":"Nov 11"},
 {"t":"Cloud Trace on Agent Gateway","st":"Preview","d":"Sep 30"}]}
```

Note: "Onboarding an agent should look like onboarding a person: a sandbox, a probation period, metrics, then promotion to production." ⚠ Readiness-evals story still needs a customer example. Sources: Agent Platform and Gemini Enterprise release notes.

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
<!-- id: p3-models | layout: full | pillar: P3 | proof: P3-01,D3-01 -->
### P3 · More intelligent
# Don't pick a model. Pick a router.

```viz
{"type":"router","p":"P3","in":"Every task","mid":"Smart Routing","out":[
 {"t":"Gemini 4 Neon","s":"GA in Gemini Enterprise · 1M context · ~110 tok/s · $3 / $15","hi":1},
 {"t":"Gemini 4 Carbon","s":"Available Oct · $4 / $20 after promo"},
 {"t":"Gemini 4 Argon","s":"Limited preview · frontier, agentic robotics"},
 {"t":"Gemini 3.x Flash","s":"High-volume, low-latency steps"},
 {"t":"Claude & 200+ models","s":"Model Garden, same governance"}]}
```

Note: "The winning architecture isn't one giant model. It's a router that sends each step to the cheapest model that gets it right. Google shipped four Gemini 4 models in about eight weeks, and the Gemini agent already routes across Gemini and Claude." Prices are per 1M input/output tokens as reported by The Decoder (Nov 19). ⚠ Flagship ordering (Hydrogen vs Argon) is unconfirmed, so don't rank them aloud.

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
<!-- id: p3-automate | layout: split | pillar: P3 | proof: P3-03,D7-01 -->
### P3 · More automated
# Stop scheduling work. Start subscribing to events.
- **Deferred tier GA** (Nov 16): 50% off agent jobs queued for off-peak; 24-hour target, 7-day state
- Antigravity **Automations**: scheduled, always-on, paused (Nov 6)
- **Remote Agents** keep working with the laptop closed

```viz
{"type":"steps","p":"P3","items":[
 {"t":"If-this-then-that","s":"Brittle rules","e":"Then"},
 {"t":"Schedules","s":"Runs at 2 a.m. whether needed or not","e":"Then"},
 {"t":"Events","s":"Runs when something happens","e":"Now"},
 {"t":"Intent","s":"Runs when something matters","e":"Next"}],"hi":3}
```

Note: "A cron job is a guess about when work will matter. An event is a fact. Intent is judgment. We're moving workflows from guesses to judgment, and pricing the patient work at half price." ⚠ No dedicated semantic-trigger launch yet; describe it as direction, not a shipped feature.

---
<!-- id: p3-open | layout: split | pillar: P3 | proof: P3-04,P3-05,D6-01 -->
### P3 · Open by design
# Your agents will work with agents you didn't build.
- Cross-cloud interconnect for AWS and Azure, **zero variable egress** (GA)
- talabat (Delivery Hero) cut data-movement cost **~40%** federating S3 Iceberg into BigQuery

```viz
{"type":"stack","layers":[
 {"t":"UCP","s":"Agentic commerce, discovery to checkout","p":"stack"},
 {"t":"AP2","s":"Agent payments","p":"P4"},
 {"t":"A2A","s":"Agent ↔ agent","p":"P2"},
 {"t":"MCP","s":"Agent ↔ tools & data","p":"P3"}]}
```

Note: "Closed agents are the new data silos. The protocols underneath — MCP for tools, A2A for other agents, AP2 for payments, UCP for commerce — mean your agents can work with your suppliers' and customers' agents." ⚠ The A2A move to the Linux Foundation is unverified; leave it out.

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
<!-- id: p4-cost | layout: split | pillar: P4 | proof: P4-01,D5-01 -->
### P4 · Lowest cost
# Own the silicon, own the cost curve.
- **Ironwood TPU** GA since April: 4.6 PFLOPS per chip, 9,216-chip superpods
- **TPU 8t / 8i** on 2nm previewed
- **Real-time spend caps** pause an agent when it hits its budget

```viz
{"type":"bars","p":"P4","items":[
 {"l":"BigQuery query processing cost, past year","val":50,"f":"−50%+"},
 {"l":"Deferred tier vs on-demand agent jobs","val":50,"f":"−50%"},
 {"l":"Tokens per answer with semantics","val":75,"f":"−75%"},
 {"l":"talabat data-movement cost","val":40,"f":"−40%"}],"max":100,"cap":"Reduction, %"}
```

Note: "Every layer you don't own is a tax you pay on every token. We design the chip, the network, the data platform and the model together, and the savings show up on your bill." TPU 8i's "80% better price-performance" is Google's claim; attribute it if used.

---
<!-- id: p4-risk | layout: split | pillar: P4 | proof: P4-02,P4-03,D2-01 -->
### P4 · Lowest risk
# Defense in depth, for a workforce that never sleeps.
- **Wiz** joined Google Cloud (closed Mar 11); still protects AWS, Azure and OCI
- **>95%** of Wiz customers adopting its AI features (Banorte, Jack Henry, AT&T)

```viz
{"type":"rings","p":"P4","core":"Agent","items":[
 {"t":"Wiz","s":"posture across every cloud"},
 {"t":"Agent Gateway","s":"network path"},
 {"t":"Agent Sandbox","s":"own boundary"},
 {"t":"Model Armor","s":"prompt & response"},
 {"t":"Agent Identity","s":"who, for whom"}]}
```

Note: "An agent is a new kind of insider. So you protect it the way you protect your crown jewels: in rings. Identity at the center, then the model shield, the sandbox, the gateway, and Wiz watching the whole estate, including the clouds that aren't ours." Skip the deal value; sources disagree ($32B vs $29.5B). The 95% figure comes from Q3 call coverage.

---
<!-- id: p4-accuracy | layout: full | pillar: P4 | proof: P4-04,P4-05 -->
### P4 · Highest accuracy
# An answer you can't verify is an opinion.

```viz
{"type":"flow","lanes":[
 {"t":"Ground","i":["80+ GA data stores","Microsoft 365 · Salesforce","BigQuery · Spanner"]},
 {"t":"Understand","i":["Knowledge Catalog semantics","Business definitions"],"hi":1},
 {"t":"Answer","i":["Right model via routing","Cited sources"]},
 {"t":"Verify","i":["Per-agent evals","Inference logging (GA)","Cloud Trace"]}],"p":"P4"}
```

Note: "Accuracy isn't a model property. It's a system property: grounding, semantics, routing and continuous evaluation. We give you every step, instrumented." ⚠ Still need a customer accuracy proof point.

---
<!-- id: stack-arch | layout: full | pillar: stack | proof: D1-02 -->
### Act III · The stack
# Only a full stack can make all four pillars true at once.

```viz
{"type":"stack","layers":[
 {"t":"Surfaces","s":"Workspace (in-flow) · your apps, portals, contact center (headless)","p":"P1"},
 {"t":"Agents","s":"Gemini agent · coworker agents · ADK agents · partner agents (A2A)","p":"P1"},
 {"t":"Control","s":"Agent Identity · Registry · Gateway · semantic policy · Model Armor","p":"P2"},
 {"t":"Models","s":"Gemini 4 family · Gemini 3.x Flash · Claude · 200+ in Model Garden","p":"P3"},
 {"t":"Context","s":"Agentic Data Cloud: BigQuery · Spanner · AlloyDB · Knowledge Catalog","p":"P3"},
 {"t":"Security","s":"Wiz multicloud posture · Security Command Center · VPC-SC","p":"P4"},
 {"t":"Compute","s":"Ironwood TPU · GPUs · deferred tier","p":"P4"}]}
```

Note: Walk it bottom to top. "Each layer is a choice somebody else makes for you, unless you own it. We own all seven, so the cost, risk and accuracy decisions are made once, together, in your favor."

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
<!-- id: stack-cloud | layout: full | pillar: stack | proof: D1-01,D5-01,D5-02 -->
### D1 · D5 · Cloud and silicon
# Growth you can underwrite, on silicon we design.

```viz
{"type":"stats","items":[
 {"n":"$30.7B","l":"Google Cloud revenue, Q3 2026","p":"P1","v":1},
 {"n":"36.2%","l":"Cloud operating margin (from 23.7%)","p":"P2","v":1},
 {"n":"$560.8B","l":"Cloud backlog","p":"P3","v":1},
 {"n":"4.6 PF","l":"per Ironwood TPU chip · 9,216-chip pods","p":"P4"}]}
```

Note: "Durability matters when you're choosing who will run your agent workforce for the next decade. A $560 billion backlog is other enterprises voting with signed contracts." Also: about 100 TPU customers; Anthropic committed to up to 1M TPUs. † Verify all Q3 figures against the 10-Q.

---
<!-- id: stack-ucp | layout: split | pillar: stack | proof: D6-01,D6-02 -->
### D6 · Consumer bets
# What works for a billion consumers gets hardened for the enterprise.
**Universal Commerce Protocol** (Jan 2026): an open standard for agentic commerce from discovery to checkout, built on A2A, AP2 and MCP. It powers checkout in AI Mode and the Gemini app.

```viz
{"type":"hub","p":"stack","core":"UCP","sub":"open standard","i":[{"t":"Shopify"},{"t":"Walmart"},{"t":"Target"},{"t":"Etsy"},{"t":"Wayfair"},{"t":"Visa"},{"t":"Mastercard"},{"t":"Stripe"},{"t":"AmEx"},{"t":"Adyen"}]}
```

Note: "When your customers' agents start shopping, they'll speak UCP. Co-developed with Shopify, Etsy, Wayfair, Target and Walmart; endorsed by Visa, Mastercard, Stripe, American Express, Adyen and more." ⚠ Expansions after January 2026 are not yet verified.

---
<!-- id: stack-antigravity | layout: full | pillar: stack | proof: D7-01,D7-02 -->
### D7 · Antigravity harness
# Software that writes software, while you sleep.

```viz
{"type":"flow","lanes":[
 {"t":"Start","i":["GitHub repo","Google Drive folder","Voice Mode prompt"]},
 {"t":"Remote Agents","i":["Run in the cloud","Laptop closed, work continues"],"hi":1},
 {"t":"Automate","i":["Scheduled","Always on","Paused"]},
 {"t":"Ship","i":["Review from your phone","Merge"]}],"p":"P3"}
```

Note: "Antigravity 2.0 shipped at I/O in May: desktop app, CLI and SDK. Version 2.29 on Nov 6 added Remote Agents, so the work keeps going after you close the lid." Commercial hook: the Gemini Code Assist entitlement bundled with Gemini Enterprise ends Mar 31, 2027, and Antigravity is the named successor. Every Code Assist customer needs a migration conversation.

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

---
<!-- id: close-line | layout: statement | pillar: none -->
### Thank you
# Play long games with long-term platforms.
The agentic enterprise is a decade-long build. Choose the stack that will still be compounding in 2036.

Note: End on Naval. Don't add a summary slide. Say: "Agents compound. So does the platform you put them on. Choose one that's playing the long game, and we'll play it with you." Then open for questions.
