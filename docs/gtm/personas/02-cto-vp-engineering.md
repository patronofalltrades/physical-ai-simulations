# Persona 2: CTO / VP Engineering

*Technical buyer and build-vs-buy owner. Analysis unless cited [Opinion, M].*

## Who they are

Leads engineering at a robotics company: controls, autonomy, ML, infrastructure. Knows Isaac Sim, MuJoCo and Gazebo, has likely tried one, and is protective of headcount and the team's focus. Sceptical of vendors who claim their sim "just works".

## What they're measured on

- Release velocity and regression rate
- Team leverage: output per engineer
- Platform choices that won't box them in (vendor lock-in, NVIDIA dependence)
- Reliability metrics the CEO reports upward

## Pains and triggers

| Pain | Evidence | Trigger |
|---|---|---|
| Simulation tooling is a time sink | Isaac Sim users report a steep learning curve, crashes and API churn ([NVIDIA forum](https://forums.developer.nvidia.com/t/2025-feedback-request-from-isaac-sim-users/322175/44)) [>12mo]; Unity and PTC both admit customers rebuilt robots by hand ([Unity](https://unity.com/blog/unity-simulation-pro-early-access); [PTC](https://www.ptc.com/en/news/2026/ptc-announces-onshape-nvidia-isaac-sim-workflow)) | A sim project slipping a quarter |
| Asset and format conversion is lossy | ROS REP 2006: USD ↔ URDF/MJCF/SDF conversions are "inherently lossy" ([REP 2006](https://reps.openrobotics.org/rep-0158-2006/)) [Fact, H] | A new robot or gripper model to integrate |
| Simulator versions themselves regress | MuJoCo 4.0.1 fixed a solver bug causing "wrong accelerations and divergence" ([changelog](https://mujoco.readthedocs.io/en/4.0.1/changelog.html)) [Fact, H] | An unexplained sim result change after an upgrade |
| Vendor speed claims don't hold up | Genesis's 43M FPS claim fell to 0.29M FPS once settings were corrected ([Stone Tao](https://stoneztao.substack.com/p/the-new-hyped-genesis-simulator-is)) [>12mo] | Evaluating a new simulator |

## What they believe about simulation

- "We can build this ourselves on Isaac Lab; it's free."
- "Sim-to-real is the hard part, and nobody solves it for you."
- "I don't want another platform in my stack."

All three are partly right. Agree, then reframe: the free engine isn't the work. **Scene construction, calibration and keeping correlation measured are the work** ([report §3](../../report/robotics-simulation-market-report.md#3-technology-landscape)).

## Message

**"Keep your stack. We do the twin-building and calibration grind and hand you rerunnable tests that plug into your CI."**

Supporting points:

1. **Built on what you already use:** Isaac Sim/Lab, Newton, MuJoCo; open formats (USD, MJCF).
2. **Calibrated, not assumed:** sim compared against your recorded real runs, with the correlation number reported.
3. **CI-native:** regression suites across checkpoints, versioned scenarios and seeds ([Trekion Eval](https://trekion.ai/products/eval)).
4. **Licence-clean:** selling simulation outputs and custom USD assets needs no NVIDIA licence ([Isaac Sim FAQ](https://docs.isaacsim.omniverse.nvidia.com/latest/common/license-faq.html)) [Fact, H].

## Build vs buy, honestly

| Factor | Build in-house | Buy evidence from a specialist |
|---|---|---|
| Licence cost | $0 (Omniverse free since May 2026) | Per site / per release |
| Time to first useful test | Months: assets, twin, calibration, harness | Weeks |
| Headcount | 1–3 sim engineers ($285k–340k for senior ML infra, [physicalai.jobs](https://www.physicalai.jobs/apptronik/staff-software-engineer-ml)) | Shared |
| Correlation evidence | Usually not measured | Reported per task |
| Lock-in risk | Low | Low if outputs are open formats and tests run in your CI |

**When build wins:** a frontier lab with a large sim team and evaluation as core IP. Say so; it builds trust.

## Discovery questions

1. What simulation have you tried, and where did it stop matching reality?
2. How long does it take to bring a new site or object into sim today?
3. Do you measure how well sim results predict real results? How?
4. What would need to be true for you to hand twin-building to someone else?

## Objections

| Objection | Response |
|---|---|
| "We'll do it on Isaac Lab-Arena; it's free." | Great base; it runs 40x faster in parallel ([NVIDIA](https://developer.nvidia.com/blog/simplify-generalist-robot-policy-evaluation-in-simulation-with-nvidia-isaac-lab-arena/)). It doesn't build your site or tell you whether its ranking holds on your floor. |
| "Black box." | Everything ships as open USD/MJCF and runs in your CI. |
| "Your sim will be wrong." | Sometimes. That's why we report the correlation number, and re-measure it. |

## Close and next step

Offer a technical spike: one task, their policy, their logs. Deliverables are a calibrated scene, a scenario suite and a correlation report. Agree the pass bar upfront (for example, rank-order agreement with their last real A/B test).
