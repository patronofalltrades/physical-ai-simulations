# Persona 6: Systems integrator (project / solutions director)

*Channel partner who controls the project and acceptance. Analysis unless cited [Opinion, M].*

## Who they are

Solutions director, project director or head of engineering at an automation integrator. Designs and commissions multi-vendor systems for manufacturers and 3PLs; owns factory and site acceptance tests (FAT/SAT). Margin lives or dies on commissioning time and rework. In Southeast Asia, integrators often pair low-cost Chinese AMRs (priced 40–60% below Western ones) with local WMS/ERP integration ([ASEAN Machine](https://www.aseanmachine.com/en/news/agv-amr-warehouse-robots-asean)) [Fact, M].

## What they're measured on

- Project margin; commissioning time; change orders
- First-time acceptance pass rate
- Bid win rate
- Repeat business and maintenance contracts

## Pains and triggers

| Pain | Evidence | Trigger |
|---|---|---|
| Commissioning overruns eat margin | Virtual commissioning cut Ferrero's warehouse go-live from 19 to 13 weeks; ~95% of errors found before the hot phase ([Siemens case](https://resources.sw.siemens.com/en-US/case-study-ferrero/)) [Fact, M] | A project over budget |
| Multi-vendor sites have no neutral test bed | Vendor simulators are tied to one fleet manager ([report §2D](../../report/robotics-simulation-market-report.md#2-competitive-landscape)) | A bid mixing two robot vendors |
| Acceptance disputes | "Commissioning is not acceptance"; config drift between pilot and production fleet ([Dagmont](https://dagmont.com/resources/amr-deployment-from-commissioning-to-customer-acceptance/)) | A customer withholding final payment |
| Learned robots are new territory | Existing tools (Process Simulate, Visual Components, RoboDK) target rule-based robots ([report §2D](../../report/robotics-simulation-market-report.md#2-competitive-landscape)) | First humanoid or learned-picking project |

## What they believe about simulation

- Already pay for it: Siemens Process Simulate X at €10.1k–21.6k per user per year; Visual Components Premium at €13k a year ([report §4](../../report/robotics-simulation-market-report.md#4-unit-economics)).
- See simulation as pre-sales and design, often given away to win the bid. The opening: post-go-live re-validation and learned-robot behaviour, which their tools don't cover.

## Message

**"Commission virtually, accept faster, and bid with evidence. We add learned-robot and multi-vendor testing to your toolkit, and you resell it as acceptance and re-validation services."**

Supporting points:

1. **Partner, not competitor:** their CAD and Siemens/Visual Components twins become inputs.
2. **Win bids:** show the customer a simulated go-live with their layout before contract.
3. **Faster acceptance:** a clause-mapped acceptance report (ISO 3691-4, R15.08-3) agreed with the customer upfront.
4. **New recurring revenue:** annual re-validation contracts after go-live.

## Partner model options (to test)

| Model | How it works | Fits when |
|---|---|---|
| Referral | Integrator introduces; Trekion contracts with end customer | Early, low-trust |
| Resell / white-label | Integrator sells "virtual commissioning + acceptance" under its brand | Integrator wants margin and control |
| Subcontract | Trekion delivers twin and suite as a line item in the integrator's project | Project-based buyers, common in SEA |

## Discovery questions

1. What share of commissioning time goes to fixing things you could have found earlier?
2. How do you handle acceptance on multi-vendor sites today?
3. Have you bid a humanoid or learned-picking project yet? What worried you?
4. Do your customers pay for re-validation after go-live, or do you absorb it?

## Objections

| Objection | Response |
|---|---|
| "We give simulation away in pre-sales." | Keep doing that. Charge for acceptance evidence and re-validation, which customers value after go-live. |
| "Chinese AMR vendors won't share their fleet manager." | Often true. Test at the site level with scans and logs; push for software-in-the-loop access as volume grows. This is a known risk ([report open questions](../../report/robotics-simulation-market-report.md#top-5-open-questions)). |
| "Our customers won't pay extra." | Bundle it into the project as risk reduction, priced below one week of commissioning overrun. |

## Close and next step

Co-deliver one project: the integrator brings the site, Trekion brings the twin and suite. Agree how the acceptance report is used in the customer contract.
