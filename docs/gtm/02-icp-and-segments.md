# ICP, segments and buyer personas

*As of 2026-12-08. Segment evidence comes from [report §4 and §9](../report/robotics-simulation-market-report.md). Everything not cited is analysis [Opinion, M].*

## Segment map

| Segment | Est. size | What they pay for today | Willingness to pay for Trekion-style evidence | Sales motion | Priority |
|---|---|---|---|---|---|
| **Robot companies deploying to customer sites** (AMR, humanoid pilots, learned picking) | Hundreds globally; VC Maps counts 172 humanoid-ecosystem companies ([VC Maps](https://vcmaps.com/maps/humanoid-robotics)) [Est, M] | Field engineers, site visits, in-house sim teams | **High**: every failed go-live costs a customer relationship | Founder-led; eng lead or VP Deployment; 1–3 month pilot | **1** |
| **Industrial operators and 3PLs** running robot fleets | Thousands of sites; SEA warehouse automation ~$0.81B (2025) ([Mordor](https://www.mordorintelligence.com/industry-reports/south-east-asia-warehouse-automation-market)) [Est, M] | Integrator projects; vendor-bundled simulation | Medium; budget sits in capex projects and acceptance | Via integrator or OEM; 6–18 month cycles ([Sacra](https://sacra.com/c/applied-intuition/)) | 2 (through partners) |
| **Systems integrators** | Many, fragmented | Seats at €4k–25k/yr (Siemens, Visual Components) | Medium; want faster commissioning and fewer go-live surprises | Partner/reseller | 2 |
| **Frontier humanoid / VLA labs** (~20) | ~20 | Real data, eval headcount, robot-hours; hiring eval engineers at $285k–340k ([physicalai.jobs](https://www.physicalai.jobs/apptronik/staff-software-engineer-ml)) | High for neutral evidence and data; low for licences; many build in-house | Technical sale; fast if champion exists | 3 (credibility, not volume) |
| **Certifiers and insurers** | TÜV SÜD, SGS/CertX, UL, Intertek; robot insurers in Asia | Testing labs; Chinese humanoid insurance ~RMB 5,000/robot/yr ([Jiemian](https://www.jiemian.com/article/13735539.html)) | Channel rather than buyer | Partnership | Channel |
| **AV / defense** | Served by Applied Intuition, Foretellix | Simulation and V&V platforms | High but taken | Avoid for now | — |
| **Academia** | Large | Nothing | ~Zero | Open-source goodwill only | — |

## Ideal customer profile (deployers, v1)

**Company:** a robotics company with robots at ≥3 customer sites, or about to scale from pilot to fleet, using learned policies or frequent software updates.

**Triggers (why now):**

- A go-live slipped because behaviour in the lab didn't hold on site.
- A new customer site with a different layout, lighting, floor or SKU mix.
- A model or firmware push that needs regression evidence before rollout.
- A customer, certifier or insurer asking for repeatable test evidence (EU Machinery Regulation from 20 Jan 2027; ANSI/A3 R15.08-3-2026 management of change) ([report §9](../report/robotics-simulation-market-report.md#9-products-we-could-offer)).
- Hiring for "robot evaluation" or "sim-to-real correlation" roles: Maven, genki, Apptronik, Embo, XDOF were hiring in late 2026 ([report §4](../report/robotics-simulation-market-report.md#4-unit-economics)).

**Disqualifiers:** a frontier lab with a large in-house sim team and no neutrality need; a rule-based arm cell already served by Siemens or Visual Components; academic-only use.

## Buyer personas

| Persona | Cares about | Pain in their words (from research) | What to show |
|---|---|---|---|
| VP Deployment / Head of Field Ops | Go-live dates, field-engineer hours, customer churn | "Commissioning is not acceptance" ([Dagmont](https://dagmont.com/resources/amr-deployment-from-commissioning-to-customer-acceptance/)) | A known past site failure reproduced in a twin; a pre-go-live scenario suite |
| Head of Robot Learning / Eval lead | Which checkpoint to ship; trust in sim numbers | "Evaluation is the bottleneck" (Dyna's Jason Ma via [Paxton](https://itcanthink.substack.com/p/robotics-evaluation-is-changing-fast)) | Correlation report (Pearson, MMRV, confidence intervals) on their tasks |
| CTO | Build vs buy; NVIDIA lock-in; team focus | Isaac Sim's steep learning curve and API churn ([forum](https://forums.developer.nvidia.com/t/2025-feedback-request-from-isaac-sim-users/322175/44)) [>12mo] | Trekion runs on the free NVIDIA/MuJoCo stack; the team keeps its own tools |
| Operator / 3PL site lead | Throughput, safety, downtime | Merge deadlocks, charger-queue collapse, drift after changes | Change re-validation report before each layout or software change |
| Certifier / insurer | Traceable, versioned evidence | No standard yet for simulation evidence ([MarketScale](https://www.marketscale.com/industries/industrial-iot/tv-sd-says-simulated-robot-safety-checks-could-start-production-up-to-30-sooner)) | Clause-mapped evidence pack (ISO 3691-4, R15.08-3) |

## Discovery questions

1. Walk me through your last three site go-lives. Which one slipped, why, and what did it cost?
2. How do you decide a checkpoint is ready to ship today? How many real trials does that take?
3. When a robot fails on site, what happens to that failure afterwards?
4. Who signs off on acceptance, and what evidence do they ask for?
5. What have you tried in simulation? Where did it stop matching reality?
6. If you could rerun every past field failure before each release, what would that be worth?

## Qualification (lightweight MEDDIC-style)

| Signal | Green | Red |
|---|---|---|
| Pain | Recent slipped go-live or field regression with a cost | "Our sim is fine" with no deployment yet |
| Champion | Eval or deployment lead who owns the problem | Only a research intern |
| Budget | Deployment or customer-success budget; capex project line | Only "innovation" money |
| Data access | Logs, scans or CAD available; can run their policy | No policy access; vendor black box (common with some Chinese AMR fleet managers) |
| Timeline | Next site or model release in <90 days | No upcoming change |
