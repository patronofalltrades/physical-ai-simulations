# Persona playbooks: who decides on simulation, and what each needs to hear

*As of 2026-12-08. One playbook per decision maker in a simulation and evaluation purchase. Facts link to sources (mostly via the [full report](../../report/robotics-simulation-market-report.md)); messaging, triggers and scripts are analysis to test in real conversations [Opinion, M].*

A simulation and evaluation deal rarely has one buyer. At a robotics company, the **eval lead** feels the pain, the **CTO** decides build vs buy, the **deployment lead** owns the outcome, and the **CEO** signs. At an industrial site, the **operations director** owns the budget, the **integrator** controls the project, and **safety** can veto. Each needs a different story.

## Buying committee map

| Persona | Role in the deal | What they buy | Primary fear | Lead message | Playbook |
|---|---|---|---|---|---|
| Robotics startup CEO / founder | Economic buyer (≤200 people) | Faster site rollouts, credible proof for customers and investors | Burning runway on failed pilots | "Every failed go-live is a lost customer. Rehearse it first." | [01](01-robotics-ceo-founder.md) |
| CTO / VP Engineering | Technical buyer; build-vs-buy owner | Leverage for a small team; no lock-in | Paying for something the team could build on free NVIDIA tools | "Keep your stack. Skip the twin-building and calibration grind." | [02](02-cto-vp-engineering.md) |
| Head of Robot Learning / Eval lead | Champion and daily user | Trustworthy checkpoint decisions, fewer real trials | Shipping a regression they didn't catch | "Know which checkpoint wins on the real floor, not just in sim." | [03](03-head-of-robot-learning-eval.md) |
| VP Deployment / Field Ops | Outcome owner; often the budget at deploying OEMs | Predictable go-lives, fewer site visits | The robot that worked in the lab fails at the customer | "Turn every field failure into a test you rerun before the next site." | [04](04-vp-deployment-field-ops.md) |
| Operations / Automation Director (manufacturer, 3PL) | End customer; budget owner for sites | Throughput, uptime, safe changes | A layout or software change that stops the floor | "Validate every change before it touches your floor." | [05](05-operations-automation-director.md) |
| Systems integrator (project / solutions director) | Channel; controls the project and acceptance | Faster commissioning, fewer go-live surprises, winning bids | Margin lost to rework and delayed acceptance | "Commission virtually, accept faster, bid with evidence." | [06](06-systems-integrator.md) |
| Safety & compliance lead / certifier | Gatekeeper; can veto | Traceable, versioned test evidence | Signing off on behaviour no one tested | "Repeatable, clause-mapped evidence for every version." | [07](07-safety-compliance-certifier.md) |

## How the personas connect

```
                ROBOTICS COMPANY (vendor side)                 CUSTOMER SITE (deployment side)
   ┌───────────────────────────────────────────┐     ┌──────────────────────────────────────────┐
   │ CEO / founder ── signs                     │     │ Ops / Automation Director ── signs       │
   │   ▲                                        │     │   ▲                                      │
   │ CTO / VP Eng ── build vs buy               │     │ Systems integrator ── runs the project   │
   │   ▲                                        │◄───►│   ▲                                      │
   │ Eval lead ── champion, feels the pain      │     │ Safety / compliance ── can veto          │
   │ VP Deployment ── owns go-live outcome  ────┼────►│ (site acceptance, change re-validation)  │
   └───────────────────────────────────────────┘     └──────────────────────────────────────────┘
                     Certifiers and insurers sit across both: they accept or reject the evidence.
```

## Which persona to start with

1. **At robotics companies deploying to sites:** start with the **eval lead** or **VP Deployment**. They feel the pain weekly. Bring the CTO in once there's a champion, and the CEO for the commercial close.
2. **At industrial sites:** start through the **integrator** or the robot vendor's deployment team. Operations directors buy outcomes on projects they already run, and most simulation today is bundled into vendor pre-sales ([report §2D](../../report/robotics-simulation-market-report.md#2-competitive-landscape)).
3. **Safety and certifiers:** engage early as a channel. TÜV SÜD's CEO says standards for simulation evidence are still needed ([MarketScale](https://www.marketscale.com/industries/industrial-iot/tv-sd-says-simulated-robot-safety-checks-could-start-production-up-to-30-sooner)).

## Shared proof points (use across personas)

| Proof point | Number | Source |
|---|---|---|
| Lab-to-site gap | ~100% in-house vs 46% / 87% at unseen customer sites | [Dyna-2](https://www.dyna.co/dyna-2) [Fact, H] |
| Generic sim benchmarks decay | SIMPLER Pearson 0.92 → ~0.40 on 2026 policies | [arXiv 2606.10366](https://arxiv.org/html/2606.10366v1) [Fact, H] |
| Site-specific twins can predict rankings | PolaRiS r = 0.98; under 1 h and 20 min of human effort per scene | [RSS 2026](https://doi.org/10.15607/rss.2026.xxii.062) [Fact, H] |
| Real-only eval is expensive | One OpenVLA eval: 2,500+ rollouts, 100+ human hours | [AutoEval](https://arxiv.org/html/2503.24278v2) [Fact, H] [>12mo] |
| Virtual commissioning pays | Ferrero warehouse live in 13 weeks vs 19; ~95% of errors found early | [Siemens case](https://resources.sw.siemens.com/en-US/case-study-ferrero/) [Fact, M] |
| Regulation is dated | EU Machinery Regulation applies from 20 Jan 2027 | [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2023/1230/2026-07-27/eng) [Fact, H] |
| The simulator itself is free | Omniverse free for production since May 2026 | [NVIDIA](https://docs.omniverse.nvidia.com/ov/latest/common/NVIDIA_Omniverse_License_Agreement.html) [Fact, H] |

All figures with confidence labels: [`data/key-numbers.csv`](../../../data/key-numbers.csv).
