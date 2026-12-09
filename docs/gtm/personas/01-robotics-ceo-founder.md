# Persona 1: Robotics startup CEO / founder

*Economic buyer at robotics companies of up to ~200 people. Analysis unless cited [Opinion, M].*

## Who they are

Founder-CEO of a humanoid, mobile-manipulation, AMR or learned-picking company moving from pilots to paid fleets. Owns the board narrative, the runway and the top customer relationships. In 2026 these companies are well funded but judged on deployments: PitchBook counts $50.4B of robotics and physical-AI VC through Q3 2026 ([PitchBook](https://pitchbook.com/news/reports/q3-2026-robotics-physical-ai-report-welcome-to-wall-e-street)) [Fact, M].

## What they're measured on

- Paid sites live and expanding; pilot-to-production conversion
- Revenue per robot and fleet uptime
- Burn per deployment; months of runway
- A credible scaling story for the next round

## Pains and triggers

| Pain | Trigger that opens a conversation |
|---|---|
| Pilots that worked in the lab stall at the customer. Industrial pilots reach scale only ~30% of the time ([McKinsey](https://www.mckinsey.com/capabilities/operations/our-insights/operations-blog/its-the-last-it-ot-mile-that-matters-in-avoiding-industry-40s-pilot-purgatory)) [Fact, M] [>12mo] | A slipped go-live, or a customer escalation |
| Each new site needs engineers on-site for weeks | Signing 3+ new sites in a quarter |
| Investors and customers ask "how do you know it works?" | Fundraise prep; an enterprise procurement review |
| Competitors announce bigger rounds and in-house sim teams | A rival's launch (e.g. Genesis AI's $500M round, [Intelligent CIO](https://www.intelligentcio.com/north-america/2026/11/18/genesis-ai-raises-us500m-at-us3-5b-valuation-to-scale-general-purpose-robots/)) |

## What they believe about simulation

- "Sim is something my engineers play with; it doesn't close deals."
- "NVIDIA gives it away; why would I pay for it?"
- Many are sympathetic to the real-data camp (Physical Intelligence, Goldberg, Brooks), so lead with deployment outcomes, not simulation ([report §7](../../report/robotics-simulation-market-report.md#7-key-opinion-leaders)).

## Message

**"Every failed go-live is a lost customer and a lost reference. Rehearse each new site in a physics-accurate twin, and rerun every past failure before each release."**

Supporting points:

1. **The lab-to-site gap is real and measurable.** Dyna's models passed ~100% in-house but 46% and 87% at unseen customer sites ([Dyna-2](https://www.dyna.co/dyna-2)).
2. **Evidence sells.** A versioned test record per site helps procurement, safety reviews and fundraising.
3. **No platform bet.** Built on the free NVIDIA and MuJoCo stack; your team keeps its tools.
4. **Priced per site or per release, not per seat.**

## Proof to show

- One of their own past field failures reproduced as a rerunnable test (the concierge proof in the [30-day plan](../04-target-accounts-and-plan.md#30-day-gtm-test-adapted-from-report-9)).
- The cost-of-failure math below, filled in with their numbers.

## Value framing (fill in with the customer)

| Input | Their number |
|---|---|
| Engineer-weeks on site per go-live | … |
| Fully loaded cost per engineer-week | … |
| Go-lives per year | … |
| % of go-lives that slip; average slip in weeks | … |
| Revenue at risk per slipped customer | … |

Rule of thumb from virtual commissioning: Ferrero cut commissioning from 19 to 13 weeks, about 32% ([Siemens case](https://resources.sw.siemens.com/en-US/case-study-ferrero/)) [Fact, M]. Use it as an analogy, not a promise.

## Discovery questions

1. Which customer go-live in the last year hurt the most, and what did it cost you?
2. How many engineers travel for a typical new site, and for how long?
3. When a customer asks how you know a new release is safe, what do you show them?
4. What will your next investor ask about deployment repeatability?

## Objections

| Objection | Response |
|---|---|
| "We'll hire a sim engineer." | Good, and they'll spend months building twins and calibration before they test anything. Start with the evidence now; they can own it later. |
| "Too early; we have two customers." | Two customers is when one failure is 50% of your references. Start with one site. |
| "Budget is tight." | Price it against one slipped go-live or one extra week of on-site engineers. |

## Close and next step

Ask for one upcoming site and one past failure. Offer a fixed-scope pilot that delivers a site twin plus a failure-case suite before the go-live date. Get the CEO's agreement on the success criterion upfront (for example, "the twin reproduces failure X, and flags at least one new risk before go-live").
