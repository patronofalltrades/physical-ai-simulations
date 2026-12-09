# Persona 7: Safety & compliance lead / certifier

*Gatekeeper who can veto, and a potential channel. Analysis unless cited [Opinion, M].*

## Who they are

Two sides of the same conversation:

- **Inside a company:** functional safety engineer, head of safety or compliance at a robot OEM or an industrial operator.
- **Outside:** a testing and certification body or notified body (TÜV SÜD, SGS/CertX, UL Solutions, Intertek), plus insurers underwriting robot fleets.

They don't buy simulation. They decide whether simulation evidence counts.

## What they're measured on

- Compliance with standards and regulations; audits passed
- Incidents and liability exposure
- Traceability: which version was tested, how, and against what

## The regulatory clock

| Item | Status | Source |
|---|---|---|
| EU Machinery Regulation 2023/1230 | Applies from 20 Jan 2027; Annex I covers ML-based (self-evolving) safety functions; notified-body involvement for such functions | [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2023/1230/2026-07-27/eng) [Fact, H] |
| Harmonised standards under it | Still unpublished as of 2 Dec 2026 | [van de Star](https://www.vandestar.com/en/inzichten/normen-robots-ai/) [Fact, M] |
| AI requirements | Via delegated acts by 2 Aug 2028 | [report insights](../../report/robotics-simulation-market-report.md#top-5-insights) [Fact, M] |
| ANSI/A3 R15.08-3-2026 | Adds management of change for industrial mobile robots | [report §9](../../report/robotics-simulation-market-report.md#9-products-we-could-offer) [Fact, M] |
| ISO 25785-1 (humanoids / dynamically stable robots) | Committee draft; DIS vote reportedly targeted for May 2027 | [physical-ai-safety.com](https://physical-ai-safety.com/blog/iso-25785-1-committee-draft-scope) [Fact, M] |
| ISO 3691-4 | Driverless industrial trucks (AMRs); basis of most AMR acceptance | Standard [Fact, H] |

## Pains

- **No standard for simulation evidence.** TÜV SÜD's CEO says complementary standards are needed on twin accuracy, traceability and scenario coverage ([MarketScale](https://www.marketscale.com/industries/industrial-iot/tv-sd-says-simulated-robot-safety-checks-could-start-production-up-to-30-sooner)).
- **Learned behaviour changes with every model update.** Evidence tied to one version goes stale.
- **Insurers lack loss history.** Chinese insurers price humanoid policies at ~RMB 5,000 per robot per year using mixed sim + real methods ([Jiemian](https://www.jiemian.com/article/13735539.html)) [Fact, M].

## Message

**"Repeatable, version-linked, clause-mapped evidence for every release. Every test is reproducible: same scenario, same seed, same pass criteria, linked to the exact model and software version."**

Supporting points:

1. **Traceability by design:** versioned scenarios, seeds, policy checkpoints and twin versions ([Trekion Eval](https://trekion.ai/products/eval)).
2. **Coverage you can audit:** scenario lists mapped to standard clauses (ISO 3691-4, R15.08-3), with gaps flagged.
3. **Honest about limits:** sim-to-real correlation reported per scenario family; real tests still required where correlation is weak.
4. **Complements certification, doesn't replace it.** SafeWorld, for example, states its output does not establish certification ([report §2H](../../report/robotics-simulation-market-report.md#2-competitive-landscape)). Position the same way.

## For certifiers and insurers as partners

| Partner | What they gain | Ask |
|---|---|---|
| TÜV SÜD (with Accenture's simulation-led safety concept, "up to 30% faster" commissioning claimed) | A technical partner for simulation evidence | Review a sample evidence annex |
| SGS / CertX (EU notified body) | Already offers simulation, test-bench and field validation | Co-pilot on one EU-bound robot |
| Insurers (e.g. APAC robot-fleet underwriters) | Better risk data | Does evidence change cover, price or limits? |

Watch: NVIDIA's Halos for Robotics includes an ANAB-accredited inspection lab, with Agility first ([NVIDIA](https://nvidianews.nvidia.com/news/nvidia-announces-halos-for-robotics-the-industrys-first-full-stack-safety-system-for-physical-ai)) [Fact, H]. Expect large OEMs to go there; the long tail and non-NVIDIA stacks need alternatives.

## Discovery questions

1. What evidence will you accept for an ML-based safety function under the Machinery Regulation?
2. How do you handle re-assessment when the model is updated?
3. What would make simulation evidence credible to you: correlation numbers, coverage metrics, third-party review?
4. (Insurers) What data would change how you price a robot fleet?

## Objections

| Objection | Response |
|---|---|
| "Simulation isn't accepted evidence." | Not on its own, yet. It reduces the real tests needed and makes re-assessment after updates tractable. We report where it isn't reliable. |
| "Too early; standards aren't out." | The regulation applies from 20 Jan 2027 regardless. Building the evidence trail now is cheaper than reconstructing it later. |

## Close and next step

Don't sell; collaborate. Ask a certifier to review one sample evidence pack and say what's missing. Their feedback shapes the product and becomes a credible reference for every other persona.
