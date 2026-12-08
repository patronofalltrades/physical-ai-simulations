# Competitive battlecards

*As of 2026-12-08. Facts come from [report §2 and §8](../report/robotics-simulation-market-report.md). The "how Trekion wins" and "landmine questions" lines are analysis [Opinion, M]; test them in real deals.*

## Landscape at a glance

| | Sells **inputs** (engines, assets, synthetic data, twins) | Sells **evidence** (verdicts, correlation, acceptance) |
|---|---|---|
| **Lab / R&D buyer** | NVIDIA Isaac/Cosmos/Newton, MuJoCo, Lightwheel assets and data, Scale/Encord, world-model labs | Isaac Lab-Arena (free), Lightwheel RoboFinals, Bifrost Manifold, Antioch, Moonlake, Runway GWM, Robocurve, RoboArena. *Crowding fast* |
| **Deployment buyer** | Siemens, Dassault, Rockwell, Visual Components, RoboDK, Parallax Worlds, AMR vendor simulators. *Rule-based robots* | Applied Intuition Dana (AV-first), NVIDIA Halos, TÜV SÜD/Accenture (concept), SafeWorld. **White space for Trekion** |

---

### NVIDIA (Isaac Sim/Lab, Omniverse, Cosmos, Isaac Lab-Arena, Halos)

- **What it is:** the free default stack. Omniverse is free for production since May 2026; Isaac Lab 3.0 GA Oct 2026; Isaac Lab-Arena is open-source policy eval that runs 40x faster in parallel (0.76 h vs 34.9 h); Halos is a safety system with an accredited inspection lab, Agility first ([licensing](https://docs.omniverse.nvidia.com/ov/latest/common/NVIDIA_Omniverse_License_Agreement.html); [Arena](https://developer.nvidia.com/blog/simplify-generalist-robot-policy-evaluation-in-simulation-with-nvidia-isaac-lab-arena/); [Halos](https://nvidianews.nvidia.com/news/nvidia-announces-halos-for-robotics-the-industrys-first-full-stack-safety-system-for-physical-ai)) [Fact, H].
- **Strengths:** free, everywhere, sets the standards (SimReady, Newton).
- **Gaps:** no customer-specific twins, no published correlation evidence, not neutral; steep learning curve.
- **How Trekion wins:** *build on NVIDIA, don't compete with it.* Position as the team that turns the free stack into site-specific, calibrated evidence. Apply to NVIDIA Inception and partner programs.
- **Landmine question:** "Isaac Lab-Arena tells you which checkpoint wins in sim. How do you know that ranking holds on your customer's floor?"

### Lightwheel (Beijing + US)

- **What it is:** SimReady assets, Real2Sim2Real, synthetic data, RoboFinals eval; co-developed Isaac Lab-Arena; reported customers include NVIDIA, Google DeepMind, Figure, 1X ([RobotScope](https://robotscope.net/companies/lightwheel-intelligence/)) [Fact, M, aggregator].
- **Traction:** CNY 1B rounds in Mar and Jun 2026; valuation ~$2B (M). Q1 2026 orders ~$100M vs CNY 550M (~$76M) depending on the source; unreconciled ([DClaw](https://dclawai.com/en/reports/lightwheel-physics-ai-2026/)).
- **Strengths:** deepest NVIDIA integration, scale, assets library.
- **Gaps:** China-domiciled (a procurement concern for some US/EU buyers) [Opinion, M]; promised sim-real correlation dataset not yet published.
- **How Trekion wins:** US-based, site-specific, deployer-first; publish correlation numbers they haven't.
- **Landmine question:** "Can they show you correlation results on your tasks, and where will your data be processed?"

### Bifrost (Manifold)

- **What it is:** synthetic data plus Manifold hosted eval at **$6/GPU-hour**, failure clustering; customers USAF, NASA, Anduril ([pricing](https://docs.manifold.bifrost.ai/pricing)) [Fact, H].
- **Strengths:** most productised self-serve sim eval; transparent price.
- **Gaps:** small capital base (~$9.7–13.7M); research-lab focus; no site twins.
- **How Trekion wins:** sell the twin and the acceptance evidence, not GPU-hours. Bifrost's $6/GPU-hr anchors the commodity floor; price above it on outcomes.

### Antioch

- **What it is:** "verifier for physical AI" — calibrated sim plus continuous eval; $32M Series A, $40.5M total ([Antioch](https://antioch.com/blog/series-a)) [Fact, H].
- **Strengths:** well funded, "verifier" framing close to Trekion's.
- **Gaps:** AV, agriculture and drone first; perception-heavy.
- **How Trekion wins:** industrial manipulation and indoor mobile robots; facility reconstruction depth.
- **Watch:** the most direct positioning overlap in 2026. Track hires and customer logos.

### Applied Intuition (Dana)

- **What it is:** AV simulation leader (~$474M 2025 revenue, talks at ~$30B valuation), launched Dana in Jul 2026 for evaluation, traceability and governance, with humanoids and warehouse robots listed ([Applied](https://www.appliedintuition.com/press-releases/applied-intuition-launches-dana); [Yahoo/Bloomberg](https://finance.yahoo.com/technology/ai/articles/applied-intuition-talks-raise-1-173653699.html)) [Fact, H/M].
- **Strengths:** enterprise trust, safety-case method, huge sales team.
- **Gaps:** AV-first; robotics vertical immature; priced for large OEMs.
- **How Trekion wins:** speed, startup price point, hands-on site reconstruction for the long tail. Window estimated at 12–24 months [Opinion, L].

### Parallax Worlds, Moonlake, Runway GWM, Decart, world-model evaluators

- **What they are:** iPhone-to-twin stress tests (Parallax, $4.9M); sim-real matched eval (Moonlake, $28M seed); world-model policy evaluation (Runway reports 0.95 ranking correlation in its own study; Decart Oasis 3 API) ([report §2F/H](../report/robotics-simulation-market-report.md#2-competitive-landscape)).
- **Gaps:** world models are optimistic about success, hallucinate small objects and are weak on contact physics ([MiraBench](https://arxiv.org/html/2605.29360)) [Fact, H].
- **How Trekion wins:** physics-accurate twins for contact-rich, safety-relevant failures; use world models as a cheap pre-screen, not the verdict.

### Industrial simulation incumbents (Siemens, Dassault, Rockwell, Visual Components, RoboDK)

- **What they are:** paid seats (€4k–25k/yr) for PLC emulation, virtual commissioning, offline programming; now integrating with Omniverse.
- **Gaps:** built for rule-based robots, not learned policies or checkpoint regression.
- **How Trekion wins:** partner, don't fight. Their twins can be inputs; Trekion adds policy-level failure testing.

### AMR vendor simulators (Locus, OTTO, Hai HaiQ)

- **What they are:** free, bundled into pre-sales and design, tied to one fleet manager.
- **Gaps:** single-vendor, little acceptance or change re-validation.
- **How Trekion wins:** multi-vendor sites and post-go-live change re-validation. Software-in-the-loop access is the risk.

### In-house teams (Tesla, Figure, Skild, Genesis AI, Boston Dynamics, Amazon Robotics)

- **Reality:** the best-funded players treat sim and eval as core IP and will not buy a platform ([report §2G](../report/robotics-simulation-market-report.md#2-competitive-landscape)) [Opinion, M–H].
- **How Trekion wins:** don't target them first. Later, sell narrowly: site reconstruction for a new customer, or a neutral audit for a partner or regulator.

---

## Objection handling

| Objection | Response | Proof point |
|---|---|---|
| "Isaac Sim is free; we'll do it ourselves." | Yes, and we build on it. What you'd be paying for is the site twin, the calibration and the evidence, which is where your engineers lose weeks. | Isaac Sim users report steep setup and API churn ([forum](https://forums.developer.nvidia.com/t/2025-feedback-request-from-isaac-sim-users/322175/44)) [>12mo]; Unity and PTC admit customers rebuilt robots by hand ([Unity](https://unity.com/blog/unity-simulation-pro-early-access)) |
| "Sim never matches reality." | Agreed for absolute success rates. Rankings are a different story, and we measure it on your tasks. | PolaRiS r = 0.98 ranking from a phone-video twin ([RSS 2026](https://doi.org/10.15607/rss.2026.xxii.062)); SIMPLER decay to ~0.40 shows why re-measurement matters |
| "We evaluate on real robots." | Keep doing the final sign-off. Use sim to cut the number of real trials and to rerun every past failure on each release. | One OpenVLA eval: 2,500+ rollouts, 100+ human hours ([AutoEval](https://arxiv.org/html/2503.24278v2)) [>12mo] |
| "World models will replace this." | They're useful pre-screens, but optimistic and weak on contact. Physics twins catch the failures that hurt. | MiraBench: "visual fidelity is a poor proxy for action fidelity" ([arXiv 2605.29360](https://arxiv.org/html/2605.29360)) |
| "Our customers don't ask for this." | They will: EU Machinery Regulation from 20 Jan 2027; R15.08-3-2026 management of change; insurers pricing with sim + real. | [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2023/1230/2026-07-27/eng); [Jiemian](https://www.jiemian.com/article/13735539.html) |
