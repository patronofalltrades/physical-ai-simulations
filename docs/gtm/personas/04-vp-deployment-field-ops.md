# Persona 4: VP Deployment / Field Operations

*Outcome owner at robot companies that deploy to customer sites; often holds the budget. Analysis unless cited [Opinion, M].*

## Who they are

Runs deployment, field engineering, solutions or customer success at a robot OEM: AMRs, humanoids or learned picking. Owns go-live dates, site acceptance and the relationship after the sale. Lives with the gap between "it worked in the lab" and "it works at the customer".

## What they're measured on

- Go-lives on time; site acceptance passed first time
- Field-engineer hours and travel per site
- Uptime and incidents after go-live
- Customer satisfaction and expansion

## Pains and triggers

| Pain | Evidence | Trigger |
|---|---|---|
| Commissioning isn't acceptance | Merge deadlocks, charger-queue collapse and config drift between pilot and production fleet block go-live ([Dagmont](https://dagmont.com/resources/amr-deployment-from-commissioning-to-customer-acceptance/)) [Fact, M] | A go-live slip |
| Every change needs re-testing | SAT guides say repeat critical tests after any software, map or station change ([RoboTransports](https://robotransports.com/integration/amr-site-acceptance-testing/)); ANSI/A3 R15.08-3-2026 adds management of change [Fact, M] | A firmware or model push across sites |
| Site conditions differ from the lab | Dyna: ~100% in-house vs 46% / 87% at unseen customer sites ([Dyna-2](https://www.dyna.co/dyna-2)) | A new customer with a different layout, lighting, floor or SKU mix |
| Field failures get fixed once, then forgotten | Dyna could not tell a worn gripper from a bad policy using its own labels ([Dyna research](https://www.dyna.co/research/scaling-customer-deployments)) | A repeat incident at a second site |

## What they believe about simulation

- "Sim is the engineering team's toy; my problems are physical."
- Respect whatever reproduces their real incidents. The peer reference: Agility recreates customer conditions "in simulation and physically onsite" ([Agility](https://www.agilityrobotics.com/content/agilitys-humanoid-deployment-process)), and Ambi rehearsed a fleet update in Isaac sim before pushing it to 30% of its US fleet ([Berkeley News](https://news.berkeley.edu/2026/11/09/recent-advances-in-ai-are-creating-a-paradigm-shift-for-robotics/)).

## Message

**"Turn every field failure into a test you rerun before the next site and the next release. Rehearse new sites in a twin before your engineers fly out."**

Supporting points:

1. **Site twins from scans and CAD:** geometry, materials and physics of the actual floor ([Trekion](https://linkedin.com/company/trekion)).
2. **Failure library:** each incident becomes a versioned scenario; the twin gets closer to reality with every deployment.
3. **Pre-go-live suite:** merges, charger peaks, mixed traffic, blocked approaches, sensor dropout ([Trekion Eval](https://trekion.ai/products/eval) example scenarios).
4. **Re-validation report** before each layout, firmware or model change.

## Proof to show

Reproduce one known historical go-live failure from their incident logs in a twin, within days. Nothing persuades this persona faster.

## Metrics to agree upfront

| Metric | Baseline | Target |
|---|---|---|
| Engineer-days on site per go-live | … | … |
| Go-lives passing acceptance first time | … | … |
| Repeat incidents across sites | … | … |
| Days from incident to regression test | … | … |

## Discovery questions

1. Walk me through your last three go-lives. Which slipped, and why?
2. What happens to a failure after it's fixed on site? Does any other site benefit?
3. How do you re-validate after a software or layout change today?
4. Which sites are coming up in the next 90 days?

## Objections

| Objection | Response |
|---|---|
| "Every site is different; a twin won't capture it." | That's why the twin is built from that site's scans and calibrated against its own runs, then updated from its incidents. |
| "My engineers don't have time to learn a tool." | They describe the edge case; the scenario is drafted for them ([Trekion Eval](https://trekion.ai/products/eval)). Reports come back ready for the customer. |
| "Our fleet manager has its own simulator." | Vendor simulators are built for pre-sales design. They rarely do post-go-live change re-validation or multi-vendor sites ([report §2D](../../report/robotics-simulation-market-report.md#2-competitive-landscape)). |

## Close and next step

Pick the next go-live. Offer a fixed-fee "site readiness" package: twin, scenario suite, readiness report delivered two weeks before engineers travel. Success means fewer on-site days or a risk caught in advance.
