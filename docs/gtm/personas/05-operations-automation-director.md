# Persona 5: Operations / Automation Director (manufacturer, 3PL)

*End customer and site budget owner. Analysis unless cited [Opinion, M].*

## Who they are

Director of Operations, Head of Automation or Engineering Manager at a manufacturer, warehouse operator or 3PL running robots from one or more vendors. Thinks in throughput, uptime, safety and payback. Buys through capex projects, usually with a systems integrator.

## What they're measured on

- Throughput (picks, moves or units per hour) and OEE
- Uptime; incidents and near-misses
- Payback on automation. Example: a Thai 3PL's 6-AMR project cost ฿18.5M with a 31-month payback ([source](https://youshouldautomatethat.tech/en/blog/warehouse-robot-thailand-2026/)) [Fact, M]
- Safe operation during changes: new layouts, peak season, new SKUs

## Pains and triggers

| Pain | Evidence | Trigger |
|---|---|---|
| Changes are risky | Layout, map, firmware or model changes can require re-validation; R15.08-3-2026 adds management of change ([report §9](../../report/robotics-simulation-market-report.md#9-products-we-could-offer)) | A re-layout, peak-season ramp or new SKU family |
| Mixed fleets, no single view | Vendor simulators are single-vendor pre-sales tools ([report §2D](../../report/robotics-simulation-market-report.md#2-competitive-landscape)) | Adding a second robot vendor |
| Traffic rules that pass in sim fail at real merge points | Recurring go-live blocker ([Dagmont](https://dagmont.com/resources/amr-deployment-from-commissioning-to-customer-acceptance/)) | Throughput below plan after go-live |
| Integration cost overruns | WMS/ERP integration adds 20–40% to project cost in ASEAN ([ASEAN Machine](https://www.aseanmachine.com/en/news/agv-amr-warehouse-robots-asean)) [Fact, M] | Budget review |
| Insurance and safety questions | Some UK insurers effectively refuse cover for AI-vision-only safety ([Insurance Business UK](https://www.insurancebusinessmag.com/uk/news/breaking-news/britains-warehouses-are-filling-up-with-chinese-robots--insurers-arent-ready-for-them-584674.aspx)) [Fact, M]; Chinese insurers price with sim + real hybrid methods ([Jiemian](https://www.jiemian.com/article/13735539.html)) | A renewal or a new robot type |

## What they believe about simulation

- Familiar with digital twins for layout and throughput (Siemens Plant Simulation, FlexSim-style tools). Often paid for them before.
- Doesn't care about policies or checkpoints. Cares whether Monday's change will stop the floor.

## Message

**"Validate every change before it touches your floor. A physics-accurate twin of your site tests new layouts, software updates and peak volumes across all your robot vendors, and gives you a pass/fail report before go-live."**

Supporting points:

1. **Speak throughput and downtime:** predicted vs actual KPIs after each go-live.
2. **Vendor-neutral:** one twin across multiple robot vendors.
3. **Evidence for safety and insurers:** versioned, repeatable test records.
4. **Proven pattern:** virtual commissioning brought Ferrero's high-bay warehouse live in 13 weeks instead of 19 ([Siemens case](https://resources.sw.siemens.com/en-US/case-study-ferrero/)) [Fact, M].

## Pricing frame

Price against the alternatives they know: a consultancy warehouse twin costs $80k–200k plus $3k–8k a month ([Silent Infotech](https://silentinfotech.com/blog/technology-solution-14/digital-twin-cost-771)) [Est, M]. Position as a per-change or annual re-validation service, tied to the capex project. In Singapore, IMDA co-funds up to 50% of AMR fleet-orchestration software ([Mordor](https://www.mordorintelligence.com/industry-reports/south-east-asia-warehouse-automation-market)) [Fact, M]; check whether grants apply.

## Discovery questions

1. What changes are planned for the floor in the next six months?
2. What happened the last time a change or update disrupted operations? What did an hour of downtime cost?
3. How many robot vendors run on your sites today? Who validates how they interact?
4. What does your insurer or safety team ask for when you add or change robots?

## Objections

| Objection | Response |
|---|---|
| "Our robot vendor handles this." | For their own robots, at design time. Who re-validates after changes, across vendors? |
| "We already have a digital twin." | Great. It's an input. Layout twins rarely test robot behaviour under the change; we add that layer. |
| "Not in this year's budget." | Attach it to the next capex project or re-layout, where re-validation is already a cost line. |

## Close and next step

Usually through the integrator or robot vendor (see [Persona 6](06-systems-integrator.md)). Offer a re-validation pilot on one upcoming change, with a predicted-vs-actual throughput scorecard after go-live.
