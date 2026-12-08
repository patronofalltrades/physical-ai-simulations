# Trekion GTM brief: what the market research means for a founding GTM hire

*As of 2026-12-08. Built on the full report in [`docs/report/`](../report/robotics-simulation-market-report.md). Labels: **[Fact]** sourced, **[Est]** estimate or calculation, **[Opinion]** analysis; confidence H/M/L.*

**Product status.** Trekion labels the [evaluation workflow](https://trekion.ai/products/eval) as in development. Treat the positioning and packages below as discovery hypotheses. The [first-pilot guide](05-first-pilot.md) distinguishes public examples, proposed deliverables and customer proof.

## The one-line takeaway

**Sell evidence, not simulation.** Simulators are now free. The money is in proving that a policy will work on a specific floor, and in re-proving it every time the policy, the robot or the site changes. Trekion's product is already aimed at this: failure cases, repeatable eval suites and site-specific twins [Opinion, M–H].

## Why this framing, in five facts

| # | Fact | Why it matters for Trekion | Source |
|---|---|---|---|
| 1 | NVIDIA Omniverse is free for development and production since May 2026; Isaac Sim/Lab are Apache 2.0 | Never sell seats or "a better simulator". Price on outcomes (suites, sites, audits) | [NVIDIA licensing](https://docs.omniverse.nvidia.com/ov/latest/common/NVIDIA_Omniverse_License_Agreement.html) [Fact, H] |
| 2 | Selling simulation *outputs* (reports, datasets, custom USD assets) needs no NVIDIA licence | An evidence/service business model is licence-clean on NVIDIA's stack | [Isaac Sim FAQ](https://docs.isaacsim.omniverse.nvidia.com/latest/common/license-faq.html) [Fact, H] |
| 3 | SIMPLER's sim-to-real correlation fell from Pearson 0.92 (2024) to ~0.40 on 2026 VLAs | Generic benchmarks go stale. Site- and task-specific twins that keep being re-checked against reality are the moat | [arXiv 2606.10366](https://arxiv.org/html/2606.10366v1) [Fact, H] |
| 4 | Dyna's models passed ~100% in-house, but 46% (Dyna-1) and 87% (Dyna-2) at unseen customer sites | The lab-to-site gap is the buyer's real pain, and it is exactly what a facility twin addresses | [Dyna-2](https://www.dyna.co/dyna-2) [Fact, H] |
| 5 | EU Machinery Regulation applies from 20 Jan 2027, covering ML-based safety functions; harmonised standards still unpublished | A dated reason for deployers to need repeatable, versioned test evidence | [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2023/1230/2026-07-27/eng) [Fact, H] |

## How Trekion's public product maps to the gaps found

Trekion describes itself as "failure intelligence for physical AI" ([trekion.ai](https://trekion.ai/)): real-to-sim facility reconstruction with physics-accurate assets, failure-case evaluation with checkpoint comparison, and sim-calibrated synthetic data from teleop, UMI or egocentric demos ([Eval](https://trekion.ai/products/eval); [Synthetic data](https://trekion.ai/products/synthetic-data-creation); [LinkedIn](https://linkedin.com/company/trekion)). Crunchbase describes the eval and synthetic-data products as in development ([Crunchbase](https://www.crunchbase.com/organization/trekion)).

| Gap in the market (report section) | Trekion capability | GTM implication [Opinion, M] |
|---|---|---|
| Opportunity to test demand for independent site acceptance or change re-validation (§1, §9) | Site twins + failures → new scenarios + regression across checkpoints | Lead message for industrial operators and AMR/humanoid deployers |
| Sim-to-real correlation is unproven and decays (§5) | Calibration of sim against recorded real runs | Publish correlation numbers per customer task; make "measured, not claimed" the brand |
| Lab eval is expensive: 2,500+ rollouts and 100+ human hours for one OpenVLA eval (§4) | Repeatable sim suites, agent-built failure cases | ROI story: robot-hours and human-hours swapped for GPU-hours |
| Real teleop data costs $28–1,200 per hour; labs still buy it (§4) | Multiply existing demos in calibrated sim | Land-and-expand: data multiplication funds the eval relationship, not the other way round |
| Asset pipelines are lossy and manual (§3) | Physics-ready assets with mass, friction, materials | Onboarding step and pre-sales hook, not the headline |

## Positioning statement (draft)

> For robotics teams and industrial operators putting learned robots onto real floors, Trekion turns every failure into a test you can rerun: a physics-accurate twin of your site, failure cases built from your own incidents, and regression evidence across every checkpoint. Unlike general-purpose simulators, which are free but generic, Trekion measures how well its sim predicts *your* robot on *your* floor, and keeps measuring.

[Opinion, M]. Test against buyer language in discovery; see [ICP and segments](02-icp-and-segments.md).

## Where to start

1. **Beachhead: deployers, not frontier labs.** Robot companies shipping to customer sites (warehouse AMRs, humanoid pilots, learned picking) and the integrators and operators who accept them. The positioning matrix's "deployment buyer × sells evidence" box is the least contested ([report §2](../report/robotics-simulation-market-report.md#2-competitive-landscape)) [Opinion, M].
2. **Credibility engine: a correlation audit for 2–3 labs.** It builds the predicted-vs-actual dataset and gives proof points for the deployer pitch. The lab side is crowded (Lightwheel, Bifrost, Antioch, Moonlake, NVIDIA Isaac Lab-Arena), so don't make it the main revenue bet ([battlecards](03-competitive-battlecards.md)).
3. **Channel: certifiers and insurers as co-sellers.** TÜV SÜD, SGS/CertX and UL already sell robot certification; TÜV SÜD's CEO says standards for simulation evidence are needed ([MarketScale](https://www.marketscale.com/industries/industrial-iot/tv-sd-says-simulated-robot-safety-checks-could-start-production-up-to-30-sooner)).

## Pricing reference points (benchmarks, not recommendations)

| Reference | Price | Source |
|---|---|---|
| Bifrost Manifold hosted sim eval | $6 per GPU-hour | [Manifold](https://docs.manifold.bifrost.ai/pricing) [Fact, H] |
| Consultancy warehouse digital twin | $80k–200k + $3k–8k/month | [Silent Infotech](https://silentinfotech.com/blog/technology-solution-14/digital-twin-cost-771) [Est, M] |
| Facility twin (plant scale) | $500k–2M+, 15–20%/yr maintenance | [Gradion](https://gradion.com/en/blog/digital-twin-manufacturing-cost-roi) [Est, M] |
| Siemens Process Simulate X | €10.1k–21.6k per user/yr | [Siemens](https://www.siemens.com/en-gb/products/tecnomatix/offerings/compare-process-simulate-x-software/) [Fact, H] |
| SimReady assets | ~$50–190 per object | [simready.com](https://simready.com/); [SIM XR](https://simxr.tech/packs/) [Fact, M] |
| Hypotheses to test (from report §9) | Site acceptance package ~$15k/~$40k tiers; lab correlation audit ~$25k–75k | [Opinion, L] |

## Risks to say out loud in a founding GTM conversation

- **Free substitutes:** NVIDIA Isaac Lab-Arena (open-source policy eval) and Halos (safety, with an accredited inspection lab) could cover part of the eval story ([NVIDIA](https://developer.nvidia.com/blog/simplify-generalist-robot-policy-evaluation-in-simulation-with-nvidia-isaac-lab-arena/)).
- **Best-funded labs build in-house** (Tesla, Figure, Skild, Genesis AI, Boston Dynamics). The third-party market is the long tail plus anyone who needs neutrality ([report §2G](../report/robotics-simulation-market-report.md#2-competitive-landscape)).
- **Scale entrant:** Applied Intuition launched Dana (evaluation, traceability, governance) with humanoids and warehouse robots as use cases ([Applied](https://www.appliedintuition.com/press-releases/applied-intuition-launches-dana)).
- **Services margins:** twin building is labour-heavy; comparable software margins are 74–89% (Unity, PTC, Ansys), services far lower ([report §4](../report/robotics-simulation-market-report.md#4-unit-economics)).
- **Facility-scale build time is unknown publicly.** Tabletop real-to-sim takes under an hour (PolaRiS); no public number exists for a whole warehouse. Trekion's own number is a differentiator if it is good.

## Numbers to keep handy

See [`data/key-numbers.csv`](../../data/key-numbers.csv): 30+ sourced figures with confidence labels, ready for decks and outreach.
