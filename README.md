# Physical AI simulation research for Trekion GTM

A working research repository for Hanif Ramadhan’s founding GTM role at [Trekion](https://trekion.ai/). Use it to understand the simulation stack, qualify a buyer’s failure case and design a paid pilot. The research snapshot is dated **8 December 2026**. Commercial proposals and margin scenarios are the author’s working hypotheses.

**Start with a failure the buyer can show you.** Trekion’s audit documents a simulated drawer task that passed when the wrong drawer moved. Bring that example to a first call and ask for one case the prospect’s own tests scored incorrectly. Trekion shows environment reconstruction, SimReady assets and demonstration augmentation publicly. Its evaluation page labels the product **in development**. [Benchmark audit](https://trekion.ai/blog/sim-benchmark-audit) · [Offerings](https://trekion.ai/) · [Evaluation status](https://trekion.ai/products/eval)

[**Open the 17-page visual field guide**](docs/gtm/visuals/field-guide.pdf) · [**Prepare a discovery call**](docs/gtm/05-first-pilot.md) · [**Look up a sourced number**](data/key-numbers.csv)

![Where Trekion fits between the robot OEM, data team, simulation engine and release owner](docs/gtm/visuals/robotics-stack.png)

## Use the research

| What you are doing | Where to go |
|---|---|
| Getting up to speed across all nine sections | [Visual field guide](docs/gtm/visuals/field-guide.pdf), including a linked reading map of 27 papers |
| Scoping simulation for a specific station | [Four workcell examples and a guide to choosing the simulation method](docs/gtm/06-workcell-simulation.md), also on pages 15–17 of the handout |
| Preparing for a conversation with the founders | [GTM brief](docs/gtm/01-trekion-gtm-brief.md) and [first-pilot scope and product status](docs/gtm/05-first-pilot.md) |
| Choosing between manipulation labs and industrial integrators | [Customer profiles and discovery questions](docs/gtm/02-icp-and-segments.md) and [named accounts and outreach plan](docs/gtm/04-target-accounts-and-plan.md) |
| Understanding the buyer’s alternatives | [Competitive battlecards](docs/gtm/03-competitive-battlecards.md) and [positioning matrix](data/tables/s2-positioning-matrix.csv) |
| Checking a claim for an email or deck | [Curated numbers](data/key-numbers.csv), [searchable source register](references/sources.csv) and [human-readable bibliography](references/bibliography.md) |
| Investigating the broader market | [Original market landscape](docs/report/robotics-simulation-market-report.md), [extracted tables](data/tables/) and [underlying research notes](research-notes/) |
| Designing a site-specific validation test | [Deployment-decision report](docs/report/deployment-decision.md) or its [printable PDF](docs/report/deployment-decision.pdf) |

## Three numbers to use carefully

| Observation | What it changes in a sales conversation |
|---|---|
| In one industrial navigation study, real-world success rose from **65.3% to 91.7%** across four scenarios after adding site-twin training and Cosmos augmentation. The authors report an **8.3 percentage-point** gap to the production stack. | Ask to compare with the installed controller on a held-out task. These are study results for a specific setup. [Industrial AMR study](https://arxiv.org/abs/2610.28432) |
| Two publishers estimated **$616M** and **$1.94B** for 2025 robotic simulation software. The higher estimate includes testing, training, maintenance and related services. | State the publisher and scope when quoting a market size. Build the reachable segment from accounts, qualifying tasks per year and proposed price. [Global Info Research](https://www.marketresearch.com/GlobalInfoResearch-v4117/Global-Robotic-Simulation-Software-Company-46032946/) · [The Business Research Company](https://www.thebusinessresearchcompany.com/report/robot-simulation-software-market-report) |
| An illustrative **$7,500** pilot reaches **60%** gross margin at **22 delivery hours**, given $75/hour labor and $1,350 in other direct costs. | Validate integration time on the second job. Trekion’s actual margins, contract prices and willingness to pay require internal data or customer evidence. [Calculation and scope](docs/gtm/05-first-pilot.md) |

## How the two reports fit together

The original landscape covers platforms, industrial incumbents, startups, investors and alternative entry strategies. The attached deployment report brings an operator’s view of AMR acceptance, paired physical trials, failure modes and cost sensitivities. The founding-GTM field guide translates that work into customer questions. The reports have overlapping paper lists and different commercial scenarios. Counts and market estimates should be compared within their original scope.

## Maintaining this repository

- Update the relevant Markdown source first. The original landscape drives the generated tables. Both reports, the research notes and the GTM briefs contribute citations to the bibliography. Rebuild from the repository root with `python3 scripts/build_data.py`.
- Maintain [key-numbers.csv](data/key-numbers.csv) by hand. Include the unit, scope, date, evidence type, confidence and source. A dated price is a snapshot. A funding announcement supports the round, while paid deployment requires separate evidence. [Data conventions](data/README.md)
- Published facts, third-party estimates and proposed pilots serve different purposes. The reports flag aging evidence, unresolved pricing or funding discrepancies and missing commercial data. Follow the cited original before reusing a number externally.
- [Changelog](CHANGELOG.md) · Maintained by [@patronofalltrades](https://github.com/patronofalltrades).

