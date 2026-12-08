# Target accounts, partners and a 30-day GTM test

*As of 2026-12-08. Every account signal below comes from public sources in the report; none implies the company is a Trekion prospect today. Tiering is analysis [Opinion, M].*

## Tier 1: deployers with a visible eval or site-gap signal

| Account | Signal | Source | Angle |
|---|---|---|---|
| Dyna Robotics | Publishes the lab-to-site gap (≈100% in-house vs 46%/87% at customer sites); "deployment is the eval" | [Dyna-2](https://www.dyna.co/dyna-2); [Dyna research](https://www.dyna.co/research/scaling-customer-deployments) | Site twins for new customer sites; failure replay |
| Agility Robotics | Recreates customer conditions "in simulation and physically onsite"; first NVIDIA Halos adopter | [Agility](https://www.agilityrobotics.com/content/agilitys-humanoid-deployment-process) | Site reconstruction from customer CAD/BIM; change re-validation |
| Apptronik | Hiring for ML infrastructure/eval ($285k–340k) | [physicalai.jobs](https://www.physicalai.jobs/apptronik/staff-software-engineer-ml) | Replace part of the in-house eval build |
| Maven Robotics | Job post for a sim-to-real correlation owner | [Greenhouse](https://job-boards.greenhouse.io/mavenrobotics/jobs/5456483008) | Correlation audit + release gate |
| genki | Eval job post | [Ashby](https://jobs.ashbyhq.com/genki/00518336-abd4-418e-9909-e78aeac620ce/application) | Same |
| Ambi Robotics | Pushed an update rehearsed in Isaac sim to 30% of its US fleet | [Berkeley News](https://news.berkeley.edu/2026/11/09/recent-advances-in-ai-are-creating-a-paradigm-shift-for-robotics/) | Fleet-update regression evidence |
| Walden Robotics | $300M at $1.1B (Jul 2026); deployed in a Toyota plant; CEO Russ Tedrake champions statistical rigor in eval | [Walden](https://www.waldenrobotics.com/news/walden-robotics-launches-from-stealth); [TRI](https://medium.com/toyotaresearch/statistical-thinking-for-robot-policy-evaluation-from-rigorous-a-b-testing-to-effective-0ae886fbd68d) | Factory-site twin + statistically powered evals |

## Tier 2: AMR vendors, integrators and operators

| Account | Why | Source |
|---|---|---|
| Hai Robotics (HaiQ simulation team) | Vendor simulator used at a Maersk Singapore site; partner-or-competitor test | [Hai](https://www.hairobotics.com/solutions/haiq-software) |
| Locus Robotics, OTTO (Rockwell) | Simulation bundled into pre-sales; post-go-live re-validation gap | [OTTO](https://ottomotors.com/blog/ama-design-stage-of-deployment/) [>12mo] |
| SESTO Robotics (Singapore) | Lists fleet simulation, FAT/SAT and strict change control | report §9 interview list |
| KION/Dematic, GXO | Facility twins with NVIDIA Mega; scale operators | [KION](https://www.kiongroup.com/en/Press/Press-Releases/Press-Releases-Detail.html?id=2954666) [>12mo] |
| Samsung (cable assembly) | Needed Newton calibrated against real measurements, via Lightwheel | [NVIDIA](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/) |

## Tier 3: frontier labs (credibility, not volume)

Physical Intelligence, Google DeepMind Robotics, NVIDIA GEAR, TRI, Skild AI, Genesis AI, FieldAI. Most build in-house; Genesis AI's CEO calls evaluation the iteration bottleneck ([TechCrunch](https://techcrunch.com/2026/05/06/khosla-backed-robotics-startup-genesis-ai-has-gone-full-stack-demo-shows/)). Approach with research collaborations or a neutral correlation study, not a platform pitch.

## Partners and channels

| Partner | Role | Why | Source |
|---|---|---|---|
| NVIDIA (Inception, Omniverse ecosystem) | Platform + co-marketing | Everyone builds on it; partner lists drive discovery | [NVIDIA Newsroom](https://nvidianews.nvidia.com/news/nvidia-and-global-robotics-leaders-take-physical-ai-to-the-real-world) |
| TÜV SÜD | Certifier, co-seller | Working on a simulation-led "Physical AI Safety Suite" concept with Accenture | [MarketScale](https://www.marketscale.com/industries/industrial-iot/tv-sd-says-simulated-robot-safety-checks-could-start-production-up-to-30-sooner) |
| SGS / CertX | Certifier (EU notified body) | Offers simulation, test-bench and field validation; route to EU Machinery Regulation buyers | report §9 |
| Hugging Face LeRobot / RoboArena / RoboChallenge | Community, distribution | Open eval infrastructure; demand ran 25–90% over capacity at RoboChallenge | [RoboChallenge report](https://robochallenge.ai/2025%20RoboChallenge%20Annual%20Report.pdf) |
| Berkeley SkyDeck network | Warm intros | Trekion is SkyDeck Batch 23 | [LinkedIn](https://linkedin.com/company/trekion) |

## Voices to engage (content and warm intros)

Ted Xiao (evaluation as the bottleneck, [Humanoid Hub](https://thehumanoidhub.com/articles/ted-xiao-post-agi-verification)), Chris Paxton ([Substack](https://itcanthink.substack.com/p/robotics-evaluation-is-changing-fast)), Russ Tedrake (statistical eval), Ken Goldberg (sim-rehearsed fleet updates), Jim Fan (world models as "simulation 2.0"). Full list with affiliations: [report §7](../report/robotics-simulation-market-report.md#7-key-opinion-leaders).

## 30-day GTM test (adapted from report §9)

| Week | Goal | Activities | Exit evidence |
|---|---|---|---|
| 1 | Problem and budget owner | 15 discovery calls: 6 deployers (Tier 1), 4 AMR vendors/integrators, 3 lab eval leads, 2 certifiers. Use the [discovery questions](02-icp-and-segments.md#discovery-questions). Log last go-live slip, cost, and who signed off | ≥8 of 10 deployers describe a costly site failure in the past 12 months; named budget owner |
| 2 | Concierge proof | Reconstruct one friendly site or cell; reproduce one real historical failure as a rerunnable test; report sim-vs-real agreement | Failure reproduced; correlation number published honestly, hit or miss |
| 3 | Pricing | Show a mock evidence report; test per-site package, per-release regression subscription, and audit pricing against the benchmarks in the [GTM brief](01-trekion-gtm-brief.md#pricing-reference-points-benchmarks-not-recommendations) | ≥3 LOIs or paid pilots; one certifier willing to review a sample |
| 4 | Decide | Kill-or-continue memo per segment | Go/no-go; 90-day pipeline plan |

**Kill signals:** deployers say vendor pre-sales simulation is enough and no budget owner exists; labs only want free Isaac Lab-Arena; AMR vendors block software-in-the-loop access.
