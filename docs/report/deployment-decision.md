# Robotics simulation and the deployment decision

## Market and technical diligence | 8 December 2026

**Recommendation · Medium confidence.** Test a paid service that helps a manufacturing integrator decide whether a changed AMR route, docking configuration or navigation release is ready for a supervised site trial. Start with a fleet you can access in Southeast Asia. Ask the plant to name the decision-maker and give you the last failed acceptance test before you build a simulator.

**What to sell.** A signed-off test protocol, reproducible simulation runs, paired physical trials and a short release recommendation covering one route and one change. The integrator buys this when it can shorten commissioning, avoid a revisit or document a disputed failure. The plant owns acceptance. A pilot price of **US$7,500** is a hypothesis to test against the buyer’s actual rework bill.

**Why now.** In a 2026 industrial navigation study, a site twin plus Cosmos augmentation improved real success from 65.3% to 91.7% across four scenarios. The learned system still trailed the production stack by 8.3 percentage points. In a separate cross-benchmark study, simulation agreed with another team’s real-robot winner in 73% of 260 decided matchups (90% interval 59–86%). Evidence from a matched installation is materially different from a public score. [Industrial navigation study](https://arxiv.org/abs/2610.28432) · [Playground analysis, Nov 2026](https://www.withplayground.ai/research/sim-to-real-gap)

**Where you could lose.** Idealworks already emulates mixed fleets in customer environments. InOrbit can execute the same mission in simulation and reality. Bifrost runs common policy benchmarks, and Robocurve has raised $10M for independent physical evaluation. Independence alone gives you little protection. The asset worth accumulating is a permissioned library of field failures linked to tests, outcomes and customer decisions. [Idealworks](https://www.idealworks.com/en/automation-infrastructure/iw-sim) · [InOrbit †](https://www.inorbit.ai/press/inorbit-robops-sim) · [Bifrost](https://www.bifrost.ai/) · [Robocurve, Sep 2026](https://robocurve.org/blog/seed-raise/)

**Investment stance.** Fund 30 days of discovery and a single paired experiment. Require a paid pilot, legal access to the controller or a supported interface, and evidence the result changed a customer decision. Treat a horizontal evaluation platform as an expansion option. A profitable local commissioning service and a venture-scale software company require different levels of reuse.

### Evidence conventions

**Fact (F)** means a linked observation. **Estimate (E)** means a calculation or explicitly assumed planning input. **Judgment (J)** means our interpretation or recommendation. H / M / L mean high / medium / low confidence. Product pages establish advertised capability. They rarely establish paid adoption, performance on your site or price. Company-reported and author-reported results are identified as such. “Not found” means no public figure located in the reviewed sources.

**Dating.** The cutoff is 8 Dec 2026. Dates before 8 Dec 2025 are historical (>12 months), including every citation marked †. Undated product pages, directories and offers have unverified publication age and describe what the publisher displayed at review. References with a 2026 date are within 12 months. Currency is USD unless indicated. The 27-paper register uses first arXiv submission month for age. Your stated operating background is the basis for the entry-segment choice.

**Reading guide.** Stack and competitors pp. 2–4 · Technology pp. 5–6 · Market and economics pp. 7–9 · Approaches and papers pp. 10–13 · People, companies and investors pp. 14–16 · Products, validation plan and interviews pp. 17–20.

# 1. Where simulation lives in the stack

**F/H for interfaces · J/M for ownership and value.** Simulation can replace the physical environment in a closed control loop. In one direction it takes actions and returns observations. In the other, field evidence updates its assumptions. Replay alone can test a perception pipeline on yesterday’s images, but cannot reveal where a robot would travel after choosing a different action. [Nav2 / Gazebo](https://docs.nav2.org/jazzy/configuration_and_development/first_time_robot_setup_guide/gazebo/) · [World simulation with external state](https://arxiv.org/abs/2611.06627) · [InOrbit real and simulated missions †](https://www.inorbit.ai/press/inorbit-robops-sim)

```text
Plant layout + operating rules       OEM robot, sensors + firmware
             ↘                           ↙
Field logs + teleop → scenario, assets and calibrated parameters
                                      ↓
Policy or ROS 2 stack ── actions → simulation / virtual devices
          ↑                            │
          └── observations + time ─────┘
                         │
           trajectories, labels and failure traces
                 ↙                        ↘
       training / fine-tuning          eval + release decision
                 ↓                        ↓
         candidate version       supervised hardware → fleet ops
                                         └→ logs / interventions ↺
```

| Boundary and typical owner | What crosses it | Where value can accrue (J) |
| --- | --- | --- |
| Plant ↔ twin · plant engineering / integrator | Maps, shifts, task orders, station geometry, acceptance criteria. Site decides what may leave and which changes trigger retesting. [Idealworks](https://www.idealworks.com/en/automation-infrastructure/iw-sim) | Faster setup per additional route. Proprietary site geometry also limits cross-customer reuse. |
| Hardware ↔ engine · OEM + simulator team | Geometry, joints, mass, actuator behavior, sensor placement, collision and timing. [Newton](https://developer.nvidia.com/newton-physics) · [asset checks](https://developer.nvidia.com/blog/5-steps-to-create-simready-assets-for-robotics-with-frontier-ai-models) | OEM holds privileged calibration data. The evaluator can own behavioral tests if the OEM exposes commands and telemetry. |
| Middleware ↔ controller · autonomy/fleet vendor | ROS 2 sensor/command interfaces or vendor SDK. VDA 5050 v3 covers fleet control/mobile robot communication. It does not itself expose an internal planner. [Nav2](https://docs.nav2.org/jazzy/configuration_and_development/first_time_robot_setup_guide/gazebo/) · [VDA, Apr 2026](https://www.vda.de/en/press/press-releases/2026/260421_PM_VDA_5050_EN) | An adapter to the actual release under test is worth more than a visually faithful animated proxy. |
| Data ↔ models · data team / model lab | Teleop and field episodes seed training and scenario selection. A VLA maps observations and instructions to actions. A world model predicts subsequent observations or states. [UMI †](https://arxiv.org/abs/2402.10329) · [DreamZero](https://arxiv.org/abs/2602.15922) | Data rights, synchronized action labels, hard negatives and reusable interventions. |
| Engine ↔ evaluator ↔ fleet · evaluator / integrator / plant | Seeded episodes, metrics, version IDs and uncertainty go to a release owner. Interventions and operating logs return from deployment. [RoboLab](https://arxiv.org/abs/2604.09860) · [InOrbit](https://www.inorbit.ai/operations) | The buyer values a traceable “test this on site” or “hold this release” decision. Physical sign-off remains with the responsible parties. |

# 2. The competitive landscape

**F/H for named offerings and disclosures. J/M for advantages and gaps.** Buyer descriptions are target users unless a named deployment or relationship is identified. Segment revenues and realized contract prices were generally not found. Capital and team-size evidence appears in §8.

| Category / representative | Product, buyer and monetization | Traction / advantage / exposure |
| --- | --- | --- |
| Platform · NVIDIA | Isaac Sim, Isaac Lab, Newton and Cosmos span simulation, learning and data generation. Monetization includes compute and optional enterprise support. [Isaac Sim](https://developer.nvidia.com/isaac/sim/) · [licensing](https://docs.omniverse.nvidia.com/usd/latest/common/NVIDIA_Omniverse_License_Agreement.html) | KION and Accenture show a warehouse application. Powerful ecosystem. Customer-specific validation and commercial independence remain openings. [KION case](https://www.accenture.com/en/case-studies/technology/ai-robots-transforming-warehouses) |
| Open engines / frameworks · MuJoCo, Gazebo, Drake, ManiSkill, Genesis World | Public engines and research frameworks for controls, integration and policy work. Engineers can self-host. Project-level commercial sales not found. [MuJoCo](https://mujoco.readthedocs.io/en/latest/mjx.html) · [Gazebo](https://gazebosim.org/libs/sim/) · [Drake](https://drake.mit.edu/doxygen_cxx/group__hydroelastic__user__guide.html) · [ManiSkill †](https://arxiv.org/abs/2410.00425) · [Genesis](https://genesis-world.readthedocs.io/en/latest/api_reference/engine/solvers/index.html) | Strong build-versus-buy substitutes. Engineers still need task authoring, hardware data and proof of transfer. §3 separates solver, simulator and benchmark. |
| Synthetic data / real-to-sim · Bifrost, Trekion, Parallel Domain | Bifrost Stardust sells labeled sensor imagery and markets Manifold for eval. Trekion calibrates captured assets and augments demonstrations. Parallel Domain offers sensor simulation. Sales-led access or quotes, realized price not found. [Bifrost](https://www.bifrost.ai/) · [Trekion](https://trekion.ai/products/synthetic-data-creation) · [Parallel Domain](https://paralleldomain.com/) | Bifrost lists Honda and ST Engineering at company level. A logo cannot identify which product a customer purchased. Asset pipelines are credible competition for a site-twin service. [Company page](https://www.bifrost.ai/company/) |
| Industrial twins / offline programming · Siemens, RoboDK, Idealworks | Siemens Process Simulate targets line engineering and virtual commissioning. RoboDK sells permanent offline-programming licenses. Idealworks targets intralogistics and offers robot-stack emulation. [Siemens](https://www.siemens.com/en-us/products/tecnomatix/process-simulate-software/) · [RoboDK](https://robodk.com/pricing) · [iw.sim](https://www.idealworks.com/en/automation-infrastructure/iw-sim) | Siemens documents TMS, RoboDK documents NASA inspection, and Idealworks documents BMW. Existing customer relationships put these vendors near acceptance budgets. [TMS case](https://resources.sw.siemens.com/en-GB/case-study-tms-tecnomatix/) · [NASA case †](https://robodk.com/blog/automated-inspection/) · [BMW case](https://www.idealworks.com/en/blog/amrs-take-a-front-seat-in-logistics-automation) |
| World-model labs · DeepMind, NVIDIA | Genie supports interactive generation. Cosmos serves world generation, reasoning and action. Distribution spans APIs/subscriptions and open model releases. Robotics-specific revenue not found. [Genie 4](https://deepmind.google/models/genie/) · [Cosmos 3](https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-3-the-open-frontier-foundation-model-for-physical-ai) | Waymo uses Genie 3 as a foundation for its driving model. A beautiful rollout can still lose object identity or ignore a commanded action. [Waymo, Feb 2026](https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/) · [WorldArena](https://arxiv.org/abs/2602.08971) |
| In-house sim · Waymo, Figure, Genesis AI | Internal simulation trains or tests a company’s own driving or manipulation product. The commercial return is in the deployed vehicle, robot or policy. [Waymo](https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/) · [Figure](https://www.figure.ai/news/helix-02) · [Genesis](https://www.genesis.ai/news/press-release-gene-265) | Privileged hardware data and large internal budgets. These teams can build tooling themselves and have limited incentive to validate rival products. |
| Eval and fleet infrastructure · Bifrost, Robocurve, RoboChallenge, InOrbit | Hosted multi-benchmark runs, independent robot tests, public challenges, or fleet operations and replay. Commercial models differ: private offers, open tools, public consortium and enterprise software. [Manifold](https://www.bifrost.ai/) · [Inspect Robots](https://robocurve.org/) · [RoboChallenge](https://robochallenge.ai/challenges) · [InOrbit](https://www.inorbit.ai/operations) | Direct overlap with generic benchmarking and paired sim/real missions. Test whether a plant procurement or commissioning team demands a separately accountable evaluator. |

# 2. Positioning matrix and the build decision

**J/M.** Two questions matter for positioning. Does the test represent the buyer’s installation? Who controls the physical evidence? Rows describe published offerings. “Not found” is an evidence gap, not a claim about private capabilities.

| Offering | Environment represented | Physical evidence / decision owner | Consequence for entry |
| --- | --- | --- | --- |
| Bifrost Manifold | Public benchmarks plus custom scenarios | Published offer emphasizes simulation grading. Matched AMR commissioning results not found. [Manifold](https://www.bifrost.ai/) | Cross-benchmark orchestration is already a product. |
| Robocurve / RoboChallenge | Shared tasks and physical rigs; RoboChallenge also connects simulation to real tests | Evaluator or benchmark committee controls protocol. [Robocurve](https://robocurve.org/) · [RoboChallenge](https://robochallenge.ai/challenges) | A public leaderboard competes for attention with established efforts. |
| Idealworks / OMRON Fleet Simulator | Site maps, fleet changes, emulated robots | OEM/integrator is close to the go-live decision. OMRON documents up to ten simulated AMRs across up to three fleets in the cited configuration. [iw.sim](https://www.idealworks.com/en/automation-infrastructure/iw-sim) · [OMRON manual](https://assets.omron.eu/downloads/latest/manual/en/md-series_platform_users_manual_en.pdf?v=2#page=73) | The incumbent can include simulation in an existing project. |
| InOrbit + ecosystem | Customer missions in virtual and real environments | Fleet orchestration captures execution data and incident history. OTTO is a named ecosystem partner. [InOrbit simulation †](https://www.inorbit.ai/press/inorbit-robops-sim) · [operations](https://www.inorbit.ai/operations) | “Connect sim to fleet logs” is already offered. Compare against the customer’s current report on the same incident. |
| Siemens / Applied Intuition / Foretellix | Customer workcells or vehicle operating domains | Engineering and verification programs define coverage and integration. [Siemens](https://www.siemens.com/en-us/products/tecnomatix/process-simulate-software/) · [Stellantis](https://www.appliedintuition.com/press-releases/stellantis-applied-intuition-vehicle-os-stla-brain) · [Foretellix](https://www.foretellix.com/news-and-events/) | Precedent for enterprise testing spend. Their purchasing motions may be too expensive for individual integrator jobs. |
| Proposed acceptance service | One customer route, software build, payload and operating envelope | Integrator and plant agree a blind holdout, physical replay and a release threshold. | Win if the independent evidence changes a decision or shortens acceptance enough to earn a repeat order. |

**The cheapest competitor is the current workflow.** Ask for the FAT/SAT spreadsheet (factory/site acceptance tests), the OEM simulation report, incident tickets, field engineer hours and the last acceptance dispute. Offer to score one historical change blind. If the existing tool plus one engineer already predicts the failures and produces acceptable evidence, the product has little value for that customer. This is a proposed diligence test.

**Where a moat might form.** Contract for permission to retain anonymized scenario parameters, software/version metadata, observed errors and test outcomes. Keep customer maps private. A second robot or second site should reuse the scenario definition and reporting pipeline. If each engagement needs a new controller implementation and proprietary map rebuild, price it as project engineering.

# 3. Choosing a simulator for the decision

**F/H for architecture · J/M for use-case selection.** A physics solver computes dynamics. A simulator adds time, sensors and a scene. A learning framework adds tasks, policies and rollout infrastructure. A benchmark specifies tasks, distributions, scoring and often datasets. Buying one does not supply all four. [Newton](https://developer.nvidia.com/newton-physics) · [Isaac Lab †](https://arxiv.org/abs/2511.04831) · [RoboLab](https://arxiv.org/abs/2604.09860)

| Technology | Where it fits | Decision-relevant strengths and limits |
| --- | --- | --- |
| NVIDIA Isaac Sim / Isaac Lab / Newton | Sim is the application and sensor environment. Lab adds parallel robot-learning workflows. Newton is a Linux Foundation-managed engine built on Warp and OpenUSD. Isaac Sim 6.2 supports Lab 3.0 GA. [6.2 release, Oct 2026](https://forums.developer.nvidia.com/t/isaac-sim-6-2-general-availability/386512) · [Newton](https://developer.nvidia.com/newton-physics) | Start here for RTX cameras/lidar, an existing USD pipeline or a customer already using Isaac. Pin backend, asset version and stepping. NVIDIA’s release fixed lost substeps, an example of software version changing test behavior. [RTX sensors](https://docs.isaacsim.omniverse.nvidia.com/latest/sensors/isaacsim_sensors_rtx.html) · [release](https://forums.developer.nvidia.com/t/isaac-sim-6-2-general-availability/386512) |
| MuJoCo / MJX / MuJoCo Warp / Playground | MuJoCo models articulated dynamics. MJX provides accelerator execution with JAX; MuJoCo Warp targets NVIDIA GPUs. Playground packages training tasks and sim-to-real examples. Warp is a compute framework, not a stand-alone robot benchmark. [MJX](https://mujoco.readthedocs.io/en/latest/mjx.html) · [MJWarp](https://mujoco.readthedocs.io/en/3.4.0/mjwarp/index.html) · [Playground †](https://arxiv.org/abs/2502.08844) · [Newton](https://developer.nvidia.com/newton-physics) | Good for large batches of similarly structured dynamics. Compare supported constraints, contacts and sensors for the exact backend. A single CPU scene can be the quicker way to debug one failure. |
| Genesis World | A multiphysics project with rigid, finite-element, particle and fluid solvers and configurable coupling. The separately financed Genesis AI company also develops its own robotics system. [solver docs](https://genesis-world.readthedocs.io/en/latest/api_reference/engine/solvers/index.html) · [coupling](https://genesis-world.readthedocs.io/en/latest/user_guide/physics/coupling/index.html) · [company](https://www.genesis.ai/news/press-release-gene-265) | Candidate for tasks dominated by deformables or mixed materials. Qualify the specific coupling and physical parameter regime with measured contact outcomes. |
| Gazebo / ROS 2 / Nav2 | Modular simulator and ROS integration, including simulated sensors and differential-drive workflows. Pair compatible ROS and Gazebo distributions. [Gazebo / ROS](https://gazebosim.org/docs/latest/ros_installation/) · [simulation library](https://gazebosim.org/libs/sim/) · [Nav2 setup](https://docs.nav2.org/jazzy/configuration_and_development/first_time_robot_setup_guide/gazebo/) | First choice for a ROS-accessible AMR pilot when timing, transforms, local planning or message handling dominate. A closed OEM controller still needs its own integration. |
| PyBullet / Drake | PyBullet exposes Bullet dynamics, model loading and control through Python. Drake offers multibody dynamics and explicitly documents compliant hydroelastic contact and its limitations. [PyBullet](https://pypi.org/project/pybullet/) · [Drake](https://drake.mit.edu/doxygen_cxx/group__hydroelastic__user__guide.html) | PyBullet is a low-friction baseline for simple rigid-body tasks. Drake is attractive for studying contact or controller sensitivity. Neither product alone yields a verified material model. |
| ManiSkill / SAPIEN | Task suite and simulation/rendering framework for GPU-parallel visual and state-based manipulation. The authors report speeds above 30,000 aggregate FPS in selected environments. [ManiSkill3 †](https://arxiv.org/abs/2410.00425) | Useful for manipulation policy regression. Rebenchmark throughput with the customer’s camera resolution, control frequency, inference and logging. |
| Discrete-event / fleet emulation | Model dispatch queues, station service times and traffic at the site level. Add actual fleet or navigation software and high-fidelity sensors only where the decision depends on them. [Siemens Tecnomatix](https://www.siemens.com/en-us/products/tecnomatix/) · [OMRON](https://assets.omron.eu/downloads/latest/manual/en/md-series_platform_users_manual_en.pdf?v=2#page=73) · [Idealworks](https://www.idealworks.com/en/automation-infrastructure/iw-sim) | Start here for fleet sizing or throughput. Use closed-loop controller tests for docking, recovery or localization. A queueing model cannot establish sensor performance. |

# 3. Fidelity, assets and transfer

**Accuracy has a target.** For a docking decision the target might be lateral error in millimeters, measured at the station. For a fleet decision it might be P95 mission time during a shift. Specify the output, operating envelope and acceptable error before choosing the renderer. The items below pair documented methods with our recommended checks. [NIST mobile robotics](https://www.nist.gov/el/intelligent-systems-division-73500/mobile-robotics-systems-research-and-standard-test-methods) · [Nav2](https://docs.nav2.org/jazzy/configuration_and_development/first_time_robot_setup_guide/gazebo/) · [Drake contact](https://drake.mit.edu/doxygen_cxx/group__hydroelastic__user__guide.html)

| Failure mechanism | Representation to buy or build | Physical check / implication (J) |
| --- | --- | --- |
| Rendering and sensor mismatch | Rasterization is useful for throughput; ray-traced sensors can represent more optical effects. Neither calibrates camera exposure, lidar reflectance, time sync or rolling latency automatically. [RTX sensor models](https://docs.isaacsim.omniverse.nvidia.com/latest/sensors/isaacsim_sensors_rtx.html) · [SIMPLER †](https://arxiv.org/abs/2405.05941) | Compare raw sensor residuals at the plant, including glare, occlusion and reflective wrap. Use photorealism when perception changes the decision. |
| Asset interchange | URDF describes robot links and joints. MJCF is MuJoCo’s model format. USD composes scene layers, references and physics schemas. Isaac provides conversion paths from URDF/MJCF. [OpenUSD](https://openusd.org/release/intro.html) · [Isaac conversion](https://forums.developer.nvidia.com/t/isaac-sim-6-1-general-availability/383280) · [MuJoCo](https://mujoco.readthedocs.io/en/latest/mjx.html) | After conversion test joint axes, units, collision proxies, inertias, frame transforms and controllers. Version the source and derived assets. Matching meshes can still produce different trajectories. |
| Real-to-sim capture | NeRF models view-dependent radiance; 3D Gaussian splatting gives a fast view representation. RoboGSim adds explicit simulation. TwinScaler fits physical parameters against observed interactions. [NeRF †](https://arxiv.org/abs/2003.08934) · [3DGS †](https://doi.org/10.1145/3592433) · [RoboGSim †](https://arxiv.org/abs/2411.11839) · [TwinScaler](https://arxiv.org/abs/2611.41005) | Capture geometry and appearance once; measure wheel slip, braking lag and connection timing separately. A walk-through video alone cannot identify loaded-wheel friction under braking. |
| Contact, deformables and fluids | Rigid contact approximations, friction, time step and compliance influence sticking and sliding. Soft bodies and fluids add material parameters, discretization and coupling. [Drake friction](https://drake.mit.edu/doxygen_cxx/group__friction__model.html) · [hydroelastic limits](https://drake.mit.edu/doxygen_cxx/group__hydroelastic__user__guide.html) · [Genesis couplers](https://genesis-world.readthedocs.io/en/latest/user_guide/physics/coupling/index.html) · [RoboTwin-Phys](https://arxiv.org/abs/2609.26292) | For a cable, cloth, bag or liquid measure a task outcome such as slip, spill or pinch success across conditions. If multiple plausible parameters reverse the verdict, mark it indeterminate. |
| GPU parallelism | Batch independent rollouts and keep state, rendering and learning on the accelerator where possible. Scene complexity, contacts, camera output and policy inference change effective throughput. [ManiSkill3 †](https://arxiv.org/abs/2410.00425) · [MJX](https://mujoco.readthedocs.io/en/latest/mjx.html) · [Isaac Lab †](https://arxiv.org/abs/2511.04831) | Measure accepted episodes per paid GPU-hour at the required sensor rate. Thousands of replicas sharing an incorrect parameter do not reduce model bias. |
| World models | Cosmos 3 models reasoning, world generation and action. NVIDIA’s interactive framework can use external simulator state. Genie 4 creates interactive worlds; DeepMind documents drift and imperfect representation of real locations. [Cosmos 3](https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-3-the-open-frontier-foundation-model-for-physical-ai) · [interactive Cosmos](https://arxiv.org/abs/2611.06627) · [Genie 4 limitations](https://deepmind.google/models/genie/) | Use generated observations for scenario discovery or visual variation. Test command sensitivity and ground truth separately. Keep collision, location and task completion tied to a measurable reference. |

**Sim-to-real audit.** Fit geometry, sensor pose and latency on a calibration set. Freeze the assets and test an unseen route, payload or day. Compare paired outcomes by failure type, rank agreement between versions, absolute errors and false passes. Report where sim is optimistic. Repeat after a floor, firmware or sensor change. This proposed protocol follows the distinction between matched and cross-setup evidence in the evaluation literature. [SIMPLER †](https://arxiv.org/abs/2405.05941) · [MolmoSpaces](https://arxiv.org/abs/2602.11337) · [Playground](https://www.withplayground.ai/research/sim-to-real-gap)

# 4. Market size and the reachable wedge

**Published estimates · F/H that the estimates were published, L for their size.** Two commercial reports differ by more than 3× on the same base year. Both sell research; their public summaries do not provide the underlying company-level sales needed to reconcile them.

| Source / definition | 2025 base | Forecast / interpretation |
| --- | --- | --- |
| Global Info Research, *Robotic Simulation Software* | $616M worldwide | $928M in 2032, 6.1% CAGR as reported. The study segments consumption value by country and compares supplier revenue by company. [Report summary, 2026](https://www.marketresearch.com/GlobalInfoResearch-v4117/Global-Robotic-Simulation-Software-Company-46032946/) |
| The Business Research Company, *Robot Simulation Software* | $1.94B worldwide | $2.25B in 2026 and $4.11B in 2030. Its definition includes testing services, training, maintenance, path planning and cloud simulation. [Report summary, 2026](https://www.thebusinessresearchcompany.com/report/robot-simulation-software-market-report) |

**Method and disagreement · J/M.** Compare the two publishers on 2025 rather than mixing forecast years. The ratio is 1.94B / 616M = 3.15. TBRC explicitly includes related service revenue. Global Info Research profiles suppliers such as RoboDK, FANUC and Yaskawa. The public material does not quantify which services or suppliers explain the $1.324B difference. Do not add AV simulation, digital twins or synthetic-data market forecasts to either number. A vendor can sell the same workload under several labels. [Global Info Research](https://www.marketresearch.com/GlobalInfoResearch-v4117/Global-Robotic-Simulation-Software-Company-46032946/) · [TBRC](https://www.thebusinessresearchcompany.com/report/robot-simulation-software-market-report)

**Bottom-up alternative · E/L.** IFR reports 117,500 transport/logistics service robots sold in 2025. Its separate industrial-robot report records 603,307 installations. Use the former as a shipment anchor. Neither is a count of unique plants, paid simulation projects or SEA manufacturing deployments. Build a *global annual new-project spending scenario* from the 117,500 units alone. [IFR service robots, Sep 2026](https://ifr.org/ifr-press-releases/news/global-sales-of-professional-service-robots-surge-24-percent) · [IFR industrial robots, Sep 2026](https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf?facet=app&mode=dark#page=4)

| Scenario, all inputs except shipments assumed | Eligible share × project conversion | Fee/project | Implied annual spend |
| --- | --- | --- | --- |
| Low | 5% of units ÷ 25 units per project = 235 projects | $5,000 | $1.18M |
| Base | 15% ÷ 12 = about 1,469 projects | $7,500 | $11.0M |
| High | 30% ÷ 6 = 5,875 projects | $12,000 | $70.5M |

**Interpretation · J/M.** This sizes a possible first-project fee pool conditional on assumptions. The eligible share absorbs geography, application, controller access and propensity to buy an independent test. Existing-fleet upgrades could add demand; fleet extensions misclassified as new projects would reduce it. SEA factory-only demand, installed sites by OEM and annual buying frequency were **not found**. Do not present $11M as measured SAM or use it to justify venture scale.

**Reachable revenue · E/L.** A team serving 10 integrators × 3 projects/year × $7,500 earns $225,000 before delivery costs. At 30 integrators × 4 projects × $7,500 it earns $900,000. Reaching $10M at that fee alone requires roughly 1,334 projects/year. The strategic question is whether repeat tests can be licensed across many sites at low incremental service cost. Validate with actual buyer lists and annual release calendars before expanding TAM.

# 4. What a simulation hour buys

**Unit discipline.** A GPU-hour is one accelerator rented for one wall-clock hour. A simulated hour is one environment advanced through 3,600 seconds of virtual time. An accepted data hour excludes resets, corrupt traces and episodes failing quality checks. Raw sensor video, synchronized robot actions and scored field outcomes have different commercial uses. [ManiSkill3 †](https://arxiv.org/abs/2410.00425) · [DROID †](https://arxiv.org/abs/2403.12945) · [ActiScale price sheet](https://actiscale.ai/data/pricing/)

| Input | Observed offer or historical anchor (F) | How to use it |
| --- | --- | --- |
| Public compute | Runpod lists L40S Secure Cloud at $1.09/h. Lambda’s single-GPU H100 SXM is $4.89/h. Hardware, bundle and availability differ. [Runpod](https://www.runpod.io/gpu-models/l40s) · [Lambda](https://lambda.ai/pricing) | Use RTX-capable hardware for Isaac RTX workloads. Verify requirements before using a training GPU quote in a rendering model. [Isaac requirements](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html) |
| Licensing | NVIDIA’s May 2026 guidance makes Omniverse free for development and production, with optional enterprise support. RoboDK Professional is listed at $3,995 permanent with $1,500 optional annual maintenance after year one. Calibration package is $17,995. [NVIDIA current guidance](https://docs.omniverse.nvidia.com/usd/latest/common/NVIDIA_Omniverse_License_Agreement.html) · [RoboDK prices](https://robodk.com/pricing) | Budget for support, third-party asset rights and compute by architecture. A free engine and a perpetual engineering seat anchor different comparisons. |
| Physical demonstrations | DROID reports 76k trajectories / 350 interaction hours, 50 collectors, 564 scenes over 12 months. UMI collects handheld demonstrations without a robot on location. [DROID †](https://arxiv.org/abs/2403.12945) · [UMI †](https://arxiv.org/abs/2402.10329) | Interaction hours say little about paid setup, travel or reset hours. UMI is attractive when its gripper and embodiment assumptions fit the task. |
| Data and rig offers | ActiScale lists $8–15/raw hour, $20–40/structured hour and $50–90/action-labeled hour. Telemanual lists $4,000/pilot and $2,400/month per active rig at scale. [ActiScale](https://actiscale.ai/data/pricing/) · [Telemanual](https://telemanual.com/pricing) | These are supplier asking prices for different deliverables. Compare QA, exclusivity, robot embodiment, resets, operator inclusion and accepted usable hours. |

**Compute examples · E/M for arithmetic, L for workload inputs.** At $1.09/GPU-h, one RTX environment running at 0.25× real time costs $4.36 per simulated hour. At an assumed aggregate 20× across environments the same hour costs $0.055. At 20× and 80% usable yield it costs $0.068 per accepted simulated hour. Measure effective speed end-to-end. Storage, network, license/support, engineering and retries beyond the stated yield are excluded. [Rate](https://www.runpod.io/gpu-models/l40s) · [throughput dependency †](https://arxiv.org/abs/2410.00425)

**Training run · E/L.** Four independently rented single H100 SXM instances × 48 h × $4.89 = $938.88 in accelerator-instance charges; ten such runs cost $9,389. This is a planning example for headless training. Distributed communication, reruns, rendering and engineering can change the bill. A multi-GPU instance has different pricing. [Single-instance rate](https://lambda.ai/pricing)

**Physical cost model · E/L.** Assume a $30/h operator, $12/h rig allocation, $8/h QA and 40% accepted yield. Teleoperated data costs ($30 + $12 + $8) / 0.40 = **$125 per accepted hour**. At 20–70% yield it ranges from $250 to $71. A supervised autonomous trial at $35/h supervision + $12/h rig + $8/h QA and 65% yield costs **$85 per accepted hour**, excluding the factory’s downtime. These are illustrative inputs, not observed regional wages. Benchmark each alternative by cost per *decision-changing failure* discovered. [DROID collection scope †](https://arxiv.org/abs/2403.12945) · [rig price anchor](https://telemanual.com/pricing)

# 4. Delivery, margins and willingness to pay

**Asset labor · E/L.** Use $75/h loaded engineering as a planning assumption. The US BLS reports a $102,440 US industrial-engineer median wage for May 2025 (historical wage period), about $49/h at 2,080 h/year before overhead. This only anchors a US scenario; obtain local labor and site-access quotes in SEA. A clean rigid fixture at 4–12 h costs $300–900; a calibrated station at 24–80 h costs $1,800–6,000; a difficult multi-zone site at 80–200 h costs $6,000–15,000. Quarterly updates at 4–16 h cost $300–1,200 each. These hours are hypotheses. [BLS † wage period](https://www.bls.gov/OOH/architecture-and-engineering/industrial-engineers.htm) · [asset authoring steps](https://developer.nvidia.com/blog/5-steps-to-create-simready-assets-for-robotics-with-frontier-ai-models) · [Trekion calibration workflow](https://trekion.ai/about)

**Pilot margin bridge · E/L.** At a $7,500 project fee, budget 32 delivery hours × $75 = $2,400, $300 compute/storage, $600 robot/site time and $450 travel/support. Direct cost $3,750, gross profit $3,750, gross margin **50%**. A 16-hour repeat with the other costs unchanged gives 66%. An 80-hour integration gives 2%. At 100 hours margin is negative. Treat founder delivery time as COGS; exclude selling time from margin and count it in CAC. No company-specific gross margins were found. [Compute anchor](https://www.runpod.io/gpu-models/l40s) · [labor anchor †](https://www.bls.gov/OOH/architecture-and-engineering/industrial-engineers.htm)

**Sales economics · E/L.** Assume 40 presales hours × $75 plus $500 expense per qualified opportunity, 25% win rate: **$14,000 CAC per new account**. With $3,750 contribution per first-type job, payback takes 3.73 jobs before overhead. A warm referral reducing presales to 12 h and expense to $200 gives $4,400 CAC at the same win rate. Record actual presales time including lost deals. No segment-specific realized CAC, win rates or sales-cycle distributions were found in the reviewed disclosures. [RoboDK checkout](https://robodk.com/buy) · [Stellantis enterprise partnership](https://www.appliedintuition.com/press-releases/stellantis-applied-intuition-vehicle-os-stla-brain)

| Segment / likely buyer | Price to test and cycle assumption (E/L) | Observable anchor and buying trigger (F + J) |
| --- | --- | --- |
| AMR / industrial integrator · delivery director; plant co-sponsor | $5k–12k/site pilot; 2–8 weeks warm, 2–6 months for a new plant vendor. Ask who pays for return visits. | RoboDK’s $3,995 seat / $17,995 calibration tier bounds an adjacent purchase. OEM fleet simulators set a low software-only ceiling. [RoboDK](https://robodk.com/pricing) · [OMRON](https://assets.omron.eu/downloads/latest/manual/en/md-series_platform_users_manual_en.pdf?v=2#page=73) |
| Humanoid or manipulation lab · head of evaluation | $15k–50k for a scoped external campaign; 1–4 months. Trigger is a pre-release decision whose real hardware time is scarce. | In-house sim at Figure and funded physical eval at Robocurve establish alternatives. Paid external campaign prices not found. [Figure](https://www.figure.ai/news/helix-02) · [Robocurve](https://robocurve.org/blog/seed-raise/) |
| AV autonomy program · verification director | $100k–500k/year for a narrowly scoped enterprise validation module; 6–18 months. High integration, security and procurement burden assumed. | Applied Intuition and Stellantis announce joint development; contract value not found. Scenario validation incumbent Foretellix remains active. [Stellantis](https://www.appliedintuition.com/press-releases/stellantis-applied-intuition-vehicle-os-stla-brain) · [Foretellix](https://www.foretellix.com/news-and-events/) |
| Research lab · PI / grant holder | $0–5k for a campaign; days to 3 months. Try self-serve credits or a shared physical rig. | Open benchmark assets and distributed evaluations are credible substitutes. [MolmoSpaces](https://arxiv.org/abs/2602.11337) · [RoboArena †](https://arxiv.org/abs/2506.18123) |

**Interview test.** Ask the buyer for their last accepted invoice, who approved it, cost of a delay, actual labor hours and renewal trigger. If an avoided visit costs $2,000 and no throughput or delay loss is proven, a $7,500 test needs several sites, releases or a different budget owner.

# 5. Which approaches work, and where they break

**J/M unless indicated.** “Works” means a specific measured task has transferred or produced useful rankings. Each commercial test below asks whether that finding survives in a buyer’s operating envelope.

| Approach | What the evidence supports | Breakpoint and commercial test |
| --- | --- | --- |
| Pure-sim RL + domain randomization | Strongest case here is constrained locomotion or low-level control. Rudin et al. transferred a quadruped gait; Figure reports simulation training for Helix 02’s low-level controller with human-motion references. [Rudin et al. †](https://arxiv.org/abs/2109.11978) · [Figure, Jan 2026](https://www.figure.ai/news/helix-02) | Out-of-range friction, actuator saturation, delay and reward exploitation. Sweep measured parameter tails; compare gait or intervention rate on held-out hardware. Do not generalize the locomotion result to a complete manipulation system. |
| Sim pretraining + real fine-tuning / co-training | Start with broad simulated experience; use real trajectories to adapt the policy or maintain a real-data loss during simulated RL. RLinf-Co demonstrates the latter on four real tabletop tasks. [Shi et al., 2026](https://arxiv.org/abs/2602.12628) | Real data can cover too few failure modes or adaptation can erase earlier capabilities. Compare real-only, sim-only and mixed training on the same real holdout at equal data-collection budget. |
| Real-to-sim twins | RialTo adapted real demonstrations using reconstructed twins. The 2026 intralogistics study compared learned navigation with an actual production stack. [RialTo †](https://arxiv.org/abs/2403.03949) · [industrial AMR study](https://arxiv.org/abs/2610.28432) | Attractive for repeated site changes. Breaks when calibration labor exceeds revisit savings or a controller is inaccessible. Blindly replay one old failure before accepting a twin. |
| Generative world models as simulators | Useful for appearance variants, hypothesis generation and action-conditioned short rollouts. WorldArena finds a gap between visual quality and downstream usefulness. Waymo combines a foundation world model with its driving domain. [WorldArena](https://arxiv.org/abs/2602.08971) · [Waymo](https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/) · [Cosmos](https://arxiv.org/abs/2611.06627) | Unvalidated for absolute failure probabilities on a new factory route. Run action-swap tests: change the steering command while holding the initial observation fixed; check whether the predicted sensor response changes as measured. |
| Imitation learning + simulation augmentation | DexMimicGen generated 21k demonstrations from 60 source demos and reported a real can-sorting transfer. TwinScaler fits a twin using real demonstrations before multiplying trajectories. [DexMimicGen †](https://arxiv.org/abs/2410.24185) · [TwinScaler](https://arxiv.org/abs/2611.41005) | Synthetic variations inherit the seed strategy and can omit recovery. Hold out a new object, partition by original seed and compare against buying another block of real demonstrations. |
| Simulation as eval / benchmark harness | Good for inexpensive regression and large scenario sweeps when calibrated. SIMPLER and MolmoSpaces report matched correlations; RoboArena offers a distributed physical check. [SIMPLER †](https://arxiv.org/abs/2405.05941) · [MolmoSpaces](https://arxiv.org/abs/2602.11337) · [RoboArena †](https://arxiv.org/abs/2506.18123) | Rankings can shift across setups, and correct ordering can coexist with optimistic success rates. Publish paired score deltas, absolute calibration error and false-pass counts by failure family. [Playground](https://www.withplayground.ai/research/sim-to-real-gap) |

**What is overclaimed · J/H.** A general “deployment-ready” score without a defined robot, software version, task, environment and field validation. MolmoSpaces reports Pearson 0.96 and Spearman 0.98 in its study. Playground reports mean within-task rank correlation 0.91 in matched builder-run studies, yet only 73% cross-team winner agreement. These are different metrics on different datasets. Neither is the probability of successful deployment at a customer site. [MolmoSpaces](https://arxiv.org/abs/2602.11337) · [Playground](https://www.withplayground.ai/research/sim-to-real-gap)

# 6. Research register

**27 selected papers.** The selection weights work first posted from 8 Dec 2024 to 8 Dec 2026 and retains older methods that explain current products. Each entry links directly to arXiv, where full author lists and revisions are available. The cited month is the first submission. The contribution is the authors’ finding (F/M for generalizability); the commercial implication is our judgment (J/M). Very recent preprints have low independent-validation confidence.

### Sim-to-real control and industrial navigation

**Physical AI for Intralogistics: Benchmarking the NVIDIA Sim-to-Real Ecosystem for Cosmos-Enhanced COMPASS Navigation on Industrial Mobile Robots**

Charbel Abi Hana, Rayan Zaitouni et al. · [arXiv 2610.28432, Oct 2026](https://arxiv.org/abs/2610.28432)

Pairs simulated and real industrial navigation tests and compares learned navigation with production software. **Commercial implication.** The most directly applicable evidence for an AMR pilot; use a production baseline.

**MuJoCo Playground**

Kevin Zakka, Baruch Tabanpour et al. · [arXiv 2502.08844, Feb 2025 †](https://arxiv.org/abs/2502.08844)

Packages accelerator simulation, rendering and training environments with examples of physical transfer. **Commercial implication.** Provides a low-cost engine baseline for a team entering through validation.

**Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning**

Nikita Rudin, David Hoeller et al. · [arXiv 2109.11978, Sep 2021 †](https://arxiv.org/abs/2109.11978)

Trains simulated quadrupeds in parallel and transfers learned walking policies to physical ANYmal. **Commercial implication.** Strong evidence for simulation when the dynamics and control objective are well defined.

**Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World**

Josh Tobin, Rachel Fong et al. · [arXiv 1703.06907, Mar 2017 †](https://arxiv.org/abs/1703.06907)

Randomizes visual properties so a perception model trained in simulation transfers to real images. **Commercial implication.** A historical basis for testing variation before spending heavily on photorealistic assets.

**Isaac Lab: A GPU-Accelerated Simulation Framework for Multi-Modal Robot Learning**

NVIDIA, Mayank Mittal et al. · [arXiv 2511.04831, Nov 2025 †](https://arxiv.org/abs/2511.04831)

Describes a GPU-accelerated framework for multimodal robot training, simulation and data workflows. **Commercial implication.** A vendor-backed baseline against which to price a managed engineering service.

### Real-to-sim reconstruction and physical identification

**TwinScaler: Scaling Up Real-world Robot Demonstrations via Automated Digital Twin Reconstruction, Identification, and Simulation**

Wenbo Wang, Fangyun Wei et al. · [arXiv 2611.41005, Nov 2026](https://arxiv.org/abs/2611.41005)

Fits reconstructed geometry and physical parameters to real demonstrations and synthesizes new trajectories. **Commercial implication.** Test whether automated reconstruction actually reduces engineer-hours on the second customer site.

**SimWorld as Policy: Reconstructed Worlds for Execution-Time Action Evaluation**

Libo Long, Rui Hu et al. · [arXiv 2612.04911, Dec 2026](https://arxiv.org/abs/2612.04911)

Reconstructs a scene from RGB-D and scores candidate actions before executing a short prefix. **Commercial implication.** Promising use of sim at inference time; seek replication before selling a release guarantee.

**Reconciling Reality through Simulation: A Real-to-Sim-to-Real Approach for Robust Manipulation**

Marcel Torne, Anthony Simeonov et al. · [arXiv 2403.03949, Mar 2024 †](https://arxiv.org/abs/2403.03949)

RialTo builds local twins and uses reinforcement learning to improve imitation policies under disturbances. **Commercial implication.** The customer’s own setting can make a small simulated task commercially relevant.

**RoboGSim: A Real2Sim2Real Robotic Gaussian Splatting Simulator**

Xinhai Li, Jialin Li et al. · [arXiv 2411.11839, Nov 2024 †](https://arxiv.org/abs/2411.11839)

Combines Gaussian-splat reconstruction with a physics engine to vary views, objects and trajectories. **Commercial implication.** Shows which extra modeling steps a visually convincing scan still needs.

**Automated Creation of Digital Cousins for Robust Policy Learning**

Tianyuan Dai, Josiah Wong et al. · [arXiv 2410.07408, Oct 2024 †](https://arxiv.org/abs/2410.07408)

Generates scenes with similar geometric and semantic affordances and tests transfer to the original scene. **Commercial implication.** A library of equivalent fixtures may cost less than exact replicas for training.

# 6. Benchmarks, synthetic data and physical evaluation

### Benchmarks for simulation at scale

**RoboTwin-Phys: Do WAMs and VLAs Understand the Physical World?**

Jiaqi Zhang, Feng Ye et al. · [arXiv 2609.26292, Sep 2026](https://arxiv.org/abs/2609.26292)

Varies 13 physical attributes and finds robustness can degrade under physical variation despite visual robustness. **Commercial implication.** Include payload, friction and dynamics in an acceptance pack even when visual tests pass.

**RoboLab: A High-Fidelity Simulation Benchmark for Analysis of Task Generalist Policies**

Xuning Yang, Rishit Dagli et al. · [arXiv 2604.09860, Apr 2026](https://arxiv.org/abs/2604.09860)

Builds evolving scenes and competency-specific perturbations to probe generalist policies in simulation. **Commercial implication.** An evaluation report can diagnose whether a release failed on perception, procedure or spatial relationships.

**RoboCasa365: A Large-Scale Simulation Framework for Training and Benchmarking Generalist Robots**

Soroush Nasiriany, Sepehr Nasiriany et al. · [arXiv 2603.04356, Mar 2026](https://arxiv.org/abs/2603.04356)

Introduces 365 tasks across 2,500 simulated kitchens with both human and synthetic demonstrations. **Commercial implication.** Large public suites reduce the resale value of generic task coverage.

**RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain Randomization for Robust Bimanual Robotic Manipulation**

Tianxing Chen, Zanxin Chen et al. · [arXiv 2506.18088, Jun 2025 †](https://arxiv.org/abs/2506.18088)

Generates bimanual demonstrations and varies clutter, light, background, table height and language across a common suite. **Commercial implication.** A public baseline and a competitor to generic synthetic task libraries.

**ManiSkill3: GPU Parallelized Robotics Simulation and Rendering for Generalizable Embodied AI**

Stone Tao, Fanbo Xiang et al. · [arXiv 2410.00425, Oct 2024 †](https://arxiv.org/abs/2410.00425)

Batches physics and rendering with heterogeneous environments and visual observations. **Commercial implication.** An eval service should measure end-to-end throughput with the actual camera and policy.

### Evaluation of robot policies in simulation and on hardware

**MolmoSpaces: A Large-Scale Open Ecosystem for Robot Navigation and Manipulation**

Yejin Kim, Wilbert Pumacay et al. · [arXiv 2602.11337, Feb 2026](https://arxiv.org/abs/2602.11337)

Releases multi-simulator assets and eight benchmark tasks; reports strong correlation in its own sim/real comparison. **Commercial implication.** Use its assets and treat its transfer result as a hypothesis on a new embodiment.

**Evaluating Real-World Robot Manipulation Policies in Simulation**

Xuanlin Li, Kyle Hsu et al. · [arXiv 2405.05941, May 2024 †](https://arxiv.org/abs/2405.05941)

Matches simulated observations and controls to real manipulation setups and compares policy behavior across the pair. **Commercial implication.** Use as the template for testing whether a local simulator preserves a release ranking.

**RoboArena: Distributed Real-World Evaluation of Generalist Robot Policies**

Pranav Atreya, Karl Pertsch et al. · [arXiv 2506.18123, Jun 2025 †](https://arxiv.org/abs/2506.18123)

Distributes double-blind paired policy evaluations across real robots, settings and evaluators. **Commercial implication.** A physical comparison network is an alternative to building every benchmark rig in-house.

**WorldEval: World Model as Real-World Robot Policies Evaluator**

Yaxuan Li, Yichen Zhu et al. · [arXiv 2505.19017, May 2025 †](https://arxiv.org/abs/2505.19017)

Conditions a video model on robot actions and compares predicted policy rankings with hardware evaluations. **Commercial implication.** A cheap screening option where action-following and calibration have been checked.

# 6. World models and demonstration economics

### World models and functional evaluation

**Interactive World Simulation with Cosmos for Physical AI**

NVIDIA, Anis Ahmad et al. · [arXiv 2611.06627, Nov 2026](https://arxiv.org/abs/2611.06627)

Streams action-conditioned visual observations and supports rendering from an external simulator’s state. **Commercial implication.** Keep a trusted dynamics backend while testing a learned sensor model.

**WorldArena: A Unified Benchmark for Evaluating Perception and Functional Utility of Embodied World Models**

Yu Shang, Zhuohang Li et al. · [arXiv 2602.08971, Feb 2026](https://arxiv.org/abs/2602.08971)

Compares perceptual quality with downstream utility as data engine, evaluator and planner across world models. **Commercial implication.** Require a task-utility metric in any world-model procurement.

**World Action Models are Zero-shot Policies**

Seonghyeon Ye, Yunhao Ge et al. · [arXiv 2602.15922, Feb 2026](https://arxiv.org/abs/2602.15922)

DreamZero learns action and subsequent observations jointly; authors demonstrate closed-loop control on robots. **Commercial implication.** A model that predicts a future can also control a robot, creating demand for independent scoring.

**Genie: Generative Interactive Environments**

Jake Bruce, Michael Dennis et al. · [arXiv 2402.15391, Feb 2024 †](https://arxiv.org/abs/2402.15391)

Learns interactive environments and latent actions from unlabeled videos. **Commercial implication.** Explains why scene generation can scale faster than validating robot-specific action semantics.

### Synthetic and real demonstration pipelines

**DexMimicGen: Automated Data Generation for Bimanual Dexterous Manipulation via Imitation Learning**

Zhenyu Jiang, Yuqi Xie et al. · [arXiv 2410.24185, Oct 2024 †](https://arxiv.org/abs/2410.24185)

Builds 21,000 synthetic bimanual demonstrations from 60 human originals and tests real can sorting. **Commercial implication.** Estimate the marginal value of expanding a seed set before funding more teleop shifts.

**MimicGen: A Data Generation System for Scalable Robot Learning using Human Demonstrations**

Ajay Mandlekar, Soroush Nasiriany et al. · [arXiv 2310.17596, Oct 2023 †](https://arxiv.org/abs/2310.17596)

Adapts roughly 200 source demonstrations into more than 50,000 simulated ones across 18 tasks. **Commercial implication.** A reference workflow for transforming a small paid seed collection into varied training data.

**DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset**

Alexander Khazatsky, Karl Pertsch et al. · [arXiv 2403.12945, Mar 2024 †](https://arxiv.org/abs/2403.12945)

Collects 350 interaction hours over 564 scenes with 50 collectors over a year. **Commercial implication.** Make collection yield, staffing and site variation explicit in real-data cost estimates.

**Universal Manipulation Interface: In-The-Wild Robot Teaching Without In-The-Wild Robots**

Cheng Chi, Zhenjia Xu et al. · [arXiv 2402.10329, Feb 2024 †](https://arxiv.org/abs/2402.10329)

Uses handheld grippers, latency matching and relative actions to transfer diverse human demonstrations. **Commercial implication.** A physical-data substitute for robot teleop when the task fits the interface.

**Reading order for a founder.** Start with the intralogistics study for the incumbent navigation baseline, SIMPLER for paired test design, RoboTwin-Phys for overlooked variation, WorldArena for action fidelity and DROID for the human cost of collecting a reference set. Read TwinScaler after you have traced the hours needed to reproduce one actual customer failure. [AMR](https://arxiv.org/abs/2610.28432) · [SIMPLER †](https://arxiv.org/abs/2405.05941) · [RoboTwin-Phys](https://arxiv.org/abs/2609.26292) · [WorldArena](https://arxiv.org/abs/2602.08971) · [DROID †](https://arxiv.org/abs/2403.12945) · [TwinScaler](https://arxiv.org/abs/2611.41005)

# 7. Whose arguments shape the market

**F/M for paraphrased positions and affiliations at the cited work.** A paper coauthor’s entry describes the team’s published position. A founder’s thesis and an investor’s portfolio rationale are evidence of what they believe. The sources in the last column are places to follow their work.

| Person / affiliation | Position and question it raises | Publication, talk or channel |
| --- | --- | --- |
| Sergey Levine · UC Berkeley | Simulation can be pragmatic today, but machines need to learn from real interaction to keep improving. He also coauthored SIMPLER. Ask which data must be physical for a test result to transfer. | [Lab profile](https://people.eecs.berkeley.edu/~svlevine/) · [Lex Fridman interview †](https://lexfridman.com/?p=4309) · [SIMPLER †](https://arxiv.org/abs/2405.05941) |
| Rodney Brooks · MIT robotics pioneer | A team that builds the simulated world and the intelligence can inadvertently construct a world that rewards its own assumptions. His alternative is to let the world expose the missing cases. | [Computer History Museum oral history †](https://archive.computerhistory.org/resources/access/text/2023/08/102792870-05-01-acc.pdf#page=12) |
| Charbel Abi Hana · Idealworks-affiliated industrial navigation research | Tests learned navigation against a production stack on real industrial mobile robots. The production comparison gives integrators an economically relevant baseline. | [Industrial AMR paper, Oct 2026](https://arxiv.org/abs/2610.28432) |
| Pranav Atreya · UC Berkeley, RoboArena | Distributed double-blind head-to-head trials can reveal behavior a centralized, fixed test misses. Ask how to retain that independence in a paid engagement. | [RoboArena project and talks](https://robo-arena.github.io/) · [paper †](https://arxiv.org/abs/2506.18123) |
| Xuning Yang · NVIDIA Robotics | RoboLab varies scenes and task competencies to diagnose what a policy actually generalizes to. Ask which perturbations predict failure on another embodiment. | [NVIDIA project, 2026](https://research.nvidia.com/labs/srl/projects/robolab/) · [paper](https://arxiv.org/abs/2604.09860) |
| Zhou Xian and Théophile Gervet · Genesis AI founders | Their approach integrates simulation, data capture, the model and a dexterous hand. It challenges the assumption that a horizontal vendor can own the most valuable training loop. | [Genesis product release](https://www.genesis.ai/news/press-release-gene-265) · [Eclipse investment thesis](https://eclipse.capital/blog/general-purpose-robotics-is-a-systems-problem) |
| Vivek Jaiswal · Trekion cofounder/CEO | Calibrating reconstruction against observed motion is part of producing useful robot-ready assets. Ask what proportion of a facility engagement is reusable. | [Founder and approach](https://trekion.ai/about) · [data pipeline](https://trekion.ai/products/synthetic-data-creation) |
| Florian Pestoni · InOrbit founder/CEO | Fleet orchestration and observing missions across environments can improve operating decisions. His product is the closest check on whether your wedge belongs inside fleet software. | [Founder statement, Sep 2025 †](https://www.inorbit.ai/press/series-a-investment) · [simulated missions †](https://www.inorbit.ai/press/inorbit-robops-sim) |
| Qasar Younis and Peter Ludwig · Applied Intuition founders | Their company argues for shared vehicle development infrastructure across industries. Auto buyers give a precedent for selling verification infrastructure to an engineering organization. | [Company overview](https://www.appliedintuition.com/api/download?filename=Company+Overview+%5BPress+Kit%5D.pdf&url=https%3A%2F%2Fcdn.sanity.io%2Ffiles%2Fa86leg7v%2Fproduction%2Fc193a9cb06c9856a93e905a907912803ee4c35ba.pdf#page=1) · [Series F founder blog, Jun 2025 †](https://www.appliedintuition.com/blog/series-f) |
| Seth Winterroth · Eclipse partner | Eclipse’s Genesis thesis favors integration of simulation, data, hardware and intelligence. Winterroth participated in the original investment evaluation. Ask what an independent evaluator could uniquely own. | [Investor profile](https://eclipse.capital/team/seth-winterroth) · [Eclipse thesis, Nov 2026](https://eclipse.capital/blog/general-purpose-robotics-is-a-systems-problem) |

**The disagreement worth testing.** Brooks and Levine articulate distinct limits: omitted reality in a hand-built test, and the long-run need for feedback from actual operation. The strongest simulation advocates in this report also use real data. The commercial question is who obtains that data, under what rights and with enough repetition to detect drift. [Brooks †](https://archive.computerhistory.org/resources/access/text/2023/08/102792870-05-01-acc.pdf#page=12) · [Levine †](https://lexfridman.com/?p=4309) · [Genesis investor thesis](https://eclipse.capital/blog/general-purpose-robotics-is-a-systems-problem) · [RoboArena †](https://arxiv.org/abs/2506.18123)

# 8. Company, lab and project diligence

**F/M for company disclosures; L/M for directory headcounts.** Ranges are company-wide unless specified. An investment, technical partner, customer logo, deployment and paid simulation contract are different evidence. Private contract values, paying-customer counts and product-level ARR were **not found** for the startups below.

| Player | Funding / headcount range | Customer evidence and latest verified signal |
| --- | --- | --- |
| Robocurve | $10M seed, Sep 2026, led by Initialized; Notable, Decasonic and YC participated. 2–10 people in Dealroom (L). [Seed](https://robocurve.org/blog/seed-raise/) · [directory](https://app.dealroom.co/companies/robocurve) | Publishes physical evaluations and open Inspect Robots. Paying plant or integrator customer not found. Direct competitor for independent frontier-model evaluation. [Product](https://robocurve.org/) |
| Bifrost AI | $8M Series A in 2024 †. Techstars shows 11–50 employees; Startup SG shows 1–10. Current count unresolved (L). [Round †](https://www.vcaonline.com/news/2024103106/bifrost-raises-8m-to-accelerate-ai-s-ability-to-solve-problems-in-the-physical-world/) · [Techstars](https://jobs.techstars.com/companies/bifrost) · [Startup SG](https://www.startupsg.gov.sg/profiles/17678) | Lists NASA, Honda, ST Engineering and others; which product and commercial terms not found. Manifold advertises multi-benchmark evaluation and Stardust synthetic imagery. [Company](https://www.bifrost.ai/company/) · [products](https://www.bifrost.ai/) |
| Trekion | Round and amount not found. 2–10 employees on company LinkedIn (L). [Company listing](https://www.linkedin.com/company/trekion) | Offers site reconstruction, physical calibration and demonstration augmentation. Named paying customer and independently validated accuracy not found. Partner candidate with clear overlapping ambitions. [Company](https://trekion.ai/about) · [workflow](https://trekion.ai/products/synthetic-data-creation) |
| Idealworks | Founded inside BMW Group; funding amount not found. 51–200 employees, company directory (M). [History](https://www.idealworks.com/en/history) · [listing](https://www.linkedin.com/company/idealworks-gmbh/) | BMW Munich seat production uses iw.hubs. North American expansion in 2026. Its iw.sim offering and industrial navigation research make it the closest technical comparator. [BMW case](https://www.idealworks.com/en/blog/amrs-take-a-front-seat-in-logistics-automation) · [iw.sim](https://www.idealworks.com/en/automation-infrastructure/iw-sim) · [AMR paper](https://arxiv.org/abs/2610.28432) |
| InOrbit.AI | Sep 2025 † Series A co-led by L’ATTITUDE and Globant Ventures; amount not disclosed in release. 11–50 employees (M). [Round †](https://www.inorbit.ai/press/series-a-investment) · [listing](https://www.linkedin.com/company/inorbitai/) | OTTO is an ecosystem partner. Ekumen collaborated on the simulated/physical mission demonstration in Jan 2024 †. Named paying customer for the specific sim module not found. [Integration announcement †](https://www.inorbit.ai/blog/robops-to-sim) · [operations](https://www.inorbit.ai/operations) |
| Parallel Domain | $30M Series B led by March Capital in 2022 †; 11–50 employees on Toyota Ventures’ board (M). [Funding †](https://paralleldomain.com/resources/parallel-domain-raises-30-million-series-b-to-super-train-ai) · [size](https://jobs.toyota.ventures/companies/parallel-domain) | Moved toward log-based replicas and announced Zack Novak as CEO in March 2026; Foretellix announced a digital-twin partnership in Nov 2025 †. Published offering includes quantitative sensor gap reports. [CEO and shift](https://paralleldomain.com/resources/parallel-domain-welcomes-zack-novak-as-ceo) · [partners](https://www.foretellix.com/news-and-events/) · [product](https://paralleldomain.com/) |
| Applied Intuition | $600M Series F financing and tender offer at $15B in Jun 2025 †. Approx. 1,000–2,000 publicly associated profiles (L); audited headcount not found. [Round †](https://www.appliedintuition.com/press-releases/series-f) · [profiles](https://www.linkedin.com/company/applied-intuition-inc/) | Stellantis expanded its relationship in May 2026. Company reports 18 of the 20 largest automakers use its solutions. November reporting of talks at $30B is unconfirmed financing, excluded from closed rounds. [Stellantis](https://www.appliedintuition.com/press-releases/stellantis-applied-intuition-vehicle-os-stla-brain) · [company brief](https://www.appliedintuition.com/api/download?filename=Company+Overview+%5BPress+Kit%5D.pdf&url=https%3A%2F%2Fcdn.sanity.io%2Ffiles%2Fa86leg7v%2Fproduction%2Fc193a9cb06c9856a93e905a907912803ee4c35ba.pdf#page=1) · [reported talks](https://bloomberg.com/news/articles/2026-11-11/applied-intuition-in-talks-to-raise-1-5-billion-at-30-billion-value) |
| Foretellix | $135M cumulative reported in Jan 2026. After 29 cuts representing ~18%, implied staff ~130 (100–150, estimate as of January). Current count not found. [CTech reporting](https://www.calcalistech.com/ctechnews/article/hjjj7b6vzx) | Foretify addresses AV verification. Published NVIDIA Halos SAFE work in Oct 2026. Woven Capital and NVIDIA invested in the 2023 Series C first close †. [Product news](https://www.foretellix.com/news-and-events/) · [investors †](https://www.foretellix.com/foretellix-raises-43-million-in-series-c-first-closing/) |

# 8. Platforms, labs, investor signals

| Player | Capital, staff and recent signal | Buyer, user or implication |
| --- | --- | --- |
| Genesis AI | Nov 2026 $500M Series A at $3.5B post-money; PitchBook lists 120 employees (range 100–150, M). The financing figure is from the issuer. [Round](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-3-5b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302941249.html) · [headcount](https://pitchbook.com/profiles/company/752588-38) | May 2026 GENE-26.5 model and dexterous hand. LG CNS is a testing and deployment partner. Revenue from simulation as a standalone product not found. [Launch](https://www.genesis.ai/news/press-release-gene-265) · [partnership](https://eclipse.capital/blog/general-purpose-robotics-is-a-systems-problem) |
| NVIDIA / Newton / Isaac Lab | Corporate-funded plus external contributors. Standalone team sizes and project funding not found. Linux Foundation manages Newton; NVIDIA, Google DeepMind and Disney Research developed it. Isaac Sim 6.2 in Oct 2026. [Newton](https://developer.nvidia.com/newton-physics) · [6.2](https://forums.developer.nvidia.com/t/isaac-sim-6-2-general-availability/386512) | KION and Accenture provide industrial reference evidence. Their warehouse collaboration is different from a publicly priced software seat. [Case](https://www.accenture.com/en/case-studies/technology/ai-robots-transforming-warehouses) |
| Google DeepMind / Waymo / Figure | Dedicated sim team sizes and budgets not found. DeepMind announced Genie 4 in Oct 2026; Waymo described its own driving world model in Feb. Figure announced Helix 02 in Jan. [Genie 4](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/introducing-genie-4/) · [Waymo](https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/) · [Figure](https://www.figure.ai/news/helix-02) | Waymo’s and Figure’s simulators serve internal systems. Figure documents BMW work; the buyer purchases automation rather than an external eval subscription. [Figure at BMW](https://www.figure.ai/news/f-03-at-bmw) |
| Siemens / RoboDK / Intrinsic | Product-level headcount and funding not found. Intrinsic announced it joined Google in 2026. Siemens offers line simulation; RoboDK posts a perpetual price. [Intrinsic](https://www.intrinsic.ai/blog/posts/intrinsic-joins-google-to-accelerate-physical-ai) · [Siemens](https://www.siemens.com/en-us/products/tecnomatix/process-simulate-software/) · [RoboDK](https://robodk.com/pricing) | TMS (Siemens case) and NASA inspection (RoboDK case †) demonstrate concrete engineering use. Flowstate provides robot workcell development and simulation. [TMS](https://resources.sw.siemens.com/en-GB/case-study-tms-tecnomatix/) · [NASA †](https://robodk.com/blog/automated-inspection/) · [Flowstate](https://www.intrinsic.ai/flowstate) |
| MuJoCo / Gazebo / Drake / Genesis World / ManiSkill | Open projects; stand-alone funding, employee ranges and customers not found. Contributor count is a different unit. Current docs show accelerator backends, ROS compatibility, contact models and coupled solvers. [MJX](https://mujoco.readthedocs.io/en/latest/mjx.html) · [Gazebo](https://gazebosim.org/docs/latest/ros_installation/) · [Drake](https://drake.mit.edu/doxygen_cxx/group__hydroelastic__user__guide.html) · [Genesis](https://genesis-world.readthedocs.io/en/latest/api_reference/engine/solvers/index.html) · [ManiSkill3 †](https://arxiv.org/abs/2410.00425) | Framework users can assemble a credible first implementation themselves. A startup should build its first paid workflow on top of these projects. |
| RoboChallenge / RoboArena / MolmoSpaces | Research and consortium projects; independent funding and employee counts not found. Dexmal and Hugging Face initiated the RoboChallenge committee in Nov 2025 †. Its challenge site now lists a simulation-to-real track. [Annual report † committee event](https://robochallenge.ai/2025%20RoboChallenge%20Annual%20Report.pdf#page=2) · [challenges](https://robochallenge.ai/challenges) | RoboArena coordinates physical evaluators. MolmoSpaces supports multiple simulator ecosystems. Use these as methodological references or public baselines. [RoboArena †](https://arxiv.org/abs/2506.18123) · [MolmoSpaces](https://arxiv.org/abs/2602.11337) |
| Adjacent developer tools · Rerun / Formant | Product-level funding and staff not verified here. Rerun exposes logging and multimodal visualization. Formant documents fleet observability and teleoperation. [Rerun](https://docs.rerun.io/dev/index.html) · [Formant](https://docs.formant.io/docs/fleet-observability) · [teleop](https://docs.formant.io/docs/getting-started-teleoperation) | Buy or integrate trace inspection where possible. Reviewers still need a release threshold and field outcomes attached to the trace. |

**Investor map · F/H on named transactions; J/M on relevance.** Initialized Capital has backed independent evaluation directly through Robocurve. Globant Ventures and L’ATTITUDE backed the fleet-operations layer. March Capital backed synthetic data/reconstruction. BlackRock-managed funds and Kleiner Perkins co-led Applied Intuition’s 2025 round. Eclipse, Khosla Ventures and Premji Invest co-led Genesis AI’s 2026 Series A. Basis Set’s November thesis explicitly seeks teams improving the economics of real robot work. Financing provides directional evidence of investor interest; it does not establish an eval customer’s budget. [Robocurve](https://robocurve.org/blog/seed-raise/) · [InOrbit †](https://www.inorbit.ai/press/series-a-investment) · [Parallel Domain †](https://paralleldomain.com/resources/parallel-domain-raises-30-million-series-b-to-super-train-ai) · [Applied †](https://www.appliedintuition.com/press-releases/series-f) · [Genesis](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-3-5b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302941249.html) · [Basis Set](https://www.basisset.com/insights/the-age-of-robots)

# 9. Seven products, ranked for your team

**J/M for ranking; E/L for effort and buyer budgets.** Rank weighs access to a buyer, ability to obtain field ground truth within 30 days, differentiation and repeatability. Effort is estimated person-weeks for an MVP using an existing engine, hardware access and one cooperative partner. Procurement and new robot purchases are outside these estimates.

| Rank / buyer / pain | MVP and build effort | Defensibility, fit and principal risk |
| --- | --- | --- |
| 1 · Site acceptance test service. Integrator delivery director / plant automation lead. A change delays handover and nobody agrees what failed. | One existing route, one change, one accessible controller. Compare current workflow with paired virtual/real tests. Deliver traces, exceptions and go/hold/retest recommendation. 3–5 person-weeks. | Best entry to the release decision. Defensibility comes from permissioned outcomes across versions/sites. Risk: OEM bundles a good-enough service or buyer values field labor savings below the fee. [iw.sim](https://www.idealworks.com/en/automation-infrastructure/iw-sim) · [InOrbit †](https://www.inorbit.ai/press/inorbit-robops-sim) |
| 2 · Field incident to regression test. AMR OEM or multi-site integrator. Failure tickets recur after map or firmware changes. | Import one log format, extract initial state, hand-author 3–5 incident-derived tests and compare two versions. 3–6 person-weeks. | Strongest recurring software fit. A versioned incident corpus and reusable adapters increase switching cost. Risk: proprietary planner and missing raw telemetry prevent closed-loop reproduction. [Nav2](https://docs.nav2.org/jazzy/configuration_and_development/first_time_robot_setup_guide/gazebo/) · [InOrbit operations](https://www.inorbit.ai/operations) |
| 3 · Independent supplier bake-off. Plant buyer comparing two AMR stacks or manipulation policies. Demos use different conditions. | Freeze task mix, evidence rules and hardware windows. Blind version labels, collect paired results and operating-cost proxies. 4–8 person-weeks. | Direct fit to your “buyers can compare” thesis. Hard-to-copy buyer relationships and physical evidence. Risk: vendors refuse comparable access or dispute fairness. [RoboArena †](https://arxiv.org/abs/2506.18123) · [Robocurve](https://robocurve.org/) |
| 4 · Calibrated site-twin service. SI or brownfield factory with layout changes. CAD and operational reality diverge. | Convert one zone, fixture and robot model. Deliver replay residuals, owner and maintenance estimate. 4–10 person-weeks. | Enables products 1–2; calibration histories have value. Risk: bespoke capture becomes a consultancy and overlaps with Trekion or Idealworks. Consider partnering. [Trekion](https://trekion.ai/about) · [Idealworks](https://www.idealworks.com/en/automation-infrastructure/iw-sim) |
| 5 · Sim-to-real validation SDK. Robotics QA team cannot tell which simulator prediction to trust. | Pair episode IDs across real/sim, compare rank and absolute error, group by version and interference type. 4–7 person-weeks. | Reusable component of a broader deployment layer. Defensibility needs unique field labels or workflow distribution. Risk: a plotting package is easy to replicate. [SIMPLER †](https://arxiv.org/abs/2405.05941) · [Playground](https://www.withplayground.ai/research/sim-to-real-gap) |
| 6 · Manipulation regression campaigns. VLA labs need external tests before checkpoint release. | Two public suites, a physical spot-check, a fixed task mix and a result reproducibility manifest. 5–9 person-weeks with partner rig. | Extends the independent eval thesis to manipulation. Risk: Bifrost, Robocurve and open research suites already aggregate demand; public tests saturate. [Manifold](https://www.bifrost.ai/) · [RoboLab](https://arxiv.org/abs/2604.09860) · [Robocurve](https://robocurve.org/) |
| 7 · Licensed scenario/asset packs. SI engineering teams repeatedly model common stations or obstructions. | Ten parameterized scenarios for one workflow with versioned geometry, acceptance metrics and calibration provenance. 4–8 person-weeks. | Useful distribution channel after several deployments. Risk: unclear reuse rights, thin marketplace liquidity and free asset substitutes. [SimReady workflow](https://developer.nvidia.com/blog/5-steps-to-create-simready-assets-for-robotics-with-frontier-ai-models) · [MolmoSpaces](https://arxiv.org/abs/2602.11337) |

**Choice.** Sell option 1 and implement just enough of option 2 to reproduce the partner’s recurring incident. A generic leaderboard, asset marketplace or general-purpose simulator would put the team furthest from its existing advantage: understanding a plant handover and reaching the people who own it.

# 9. A 30-day test with a go / hold decision

**Proposal · J/M.** One SEA integrator with an installed AMR and one named plant-side reviewer. Use your existing manufacturing relationships for access. Keep a second account in discovery so one friendly customer cannot stand in for a market.

| When | Action / owner | Evidence required to continue |
| --- | --- | --- |
| Days 1–5 · commercial lead | Interview 6 integrator/OEM people and 4 plant-side budget or sign-off owners. Ask for the last failed handover, a redacted acceptance checklist, project economics and the last software or route change. Offer a fixed-fee test. | Two prospects provide an actual artifact; one gives a budget owner, site window and permission to compare results. Record “OEM already does it” as an alternative with a price and sample output. |
| Days 6–10 · technical lead + partner | Choose one docking/route recovery incident. Obtain a controller build/API, map, timestamps, payload class, ground truth and physical rig. Sign data terms. Reserve a second incident or route, unseen until after calibration. | Reproduce the historical failure with the actual controller or documented interface. If the only possible test is an animation of a guessed policy, switch partner or narrow to dispatch-level testing and label the new scope. |
| Days 11–20 · field + simulation engineer | Calibrate only on the first case. Freeze software, geometry and thresholds. Pre-register a baseline, candidate change and four condition families, e.g. dock approach angle, pallet position, payload and constrained traffic. Aim for 5 repeats × 2 versions × 4 conditions = 40 paired cases, 40 physical + 40 matched virtual trials; add a larger synthetic sweep separately. | Ground truth: docking error in mm, completion before timeout, interventions and P50/P95 cycle time. Use timestamped physical measurements. Blind the scorer where possible. Label any untested condition and report reset time. |
| Days 21–25 · evaluator | Compare sim and field per case. Report absolute time/error bias, version winner where the difference is measurable, disagreement and false passes. Compare with OEM tools and engineering judgment on the same holdout. | Target ≥80% pass/fail agreement on evaluable cases, no unexplained consequential false pass, and ≥25% less engineering time for the repeat run. Report class balance and confidence intervals. Treat any missed critical failure as a hold pending investigation. |
| Days 26–30 · founders + site sponsor | Present unit economics and failures to the site signatory. Request $7,500 for the pilot or a priced second deployment. Ask which decision changed, what delay was avoided and which stage would fund a repeat. | **Go** if one customer pays or issues a purchase order, two accounts confirm recurring tests, one buyer changes a real decision, and a repeat delivery plausibly exceeds 60% gross margin. **Hold** for a technical signal with no budget owner. **Stop this wedge** if access, economic benefit or incremental evidence fails at both accounts. |

**Interpretation discipline.** Report false passes as false passes / actual physical failures and also as a count among all simulated passes. If the holdout contains few failures, neither recall nor false-pass risk is well established. Even with 0 failures in 40 independent representative trials, the one-sided exact 95% upper bound is 1 − 0.05^(1/40) ≈ 7.2%. Repeated runs on one route are correlated and give weaker fleet-wide evidence. Do not use this pilot to certify a robot or promise fleet safety. ISO 3691-4 covers safety requirements and verification for driverless industrial trucks. [NIST exact binomial](https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/exacbici.htm) · [ISO 3691-4:2023 †](https://www.iso.org/standard/83545.html)

**Margin checkpoint.** Track all engineering and support time plus direct expenses. At $7,500 revenue, $1,350 nonlabor direct costs and $75/h, 60% gross margin allows **22 delivery hours**. The first project can exceed that; the second must show where those hours disappear. If a positive economic outcome requires hypothetical downtime savings, seek a buyer willing to put those savings in writing.

# Top five insights

1. **A matched test can support a local release decision.** Research agreement is strongest when the simulator mirrors a particular setup. Cross-team winner agreement of 73% is a warning against selling a general deployment score. [Playground](https://www.withplayground.ai/research/sim-to-real-gap) · [industrial AMR evidence](https://arxiv.org/abs/2610.28432)

2. **Mixed-fleet simulation and independent benchmarks already have suppliers.** Idealworks, InOrbit, Bifrost and Robocurve cover substantial parts of this proposal. Differentiate on a particular industrial acceptance decision and prove incremental value against the incumbent. [Idealworks](https://www.idealworks.com/en/automation-infrastructure/iw-sim) · [InOrbit †](https://www.inorbit.ai/press/inorbit-robops-sim) · [Manifold](https://www.bifrost.ai/) · [Robocurve](https://robocurve.org/blog/seed-raise/)

3. **Field access determines technical credibility.** Location, latency, friction and contact can change the result; visual fidelity alone cannot validate them. A matched physical trace helps resolve which error matters. [RoboTwin-Phys](https://arxiv.org/abs/2609.26292) · [TwinScaler](https://arxiv.org/abs/2611.41005) · [WorldArena](https://arxiv.org/abs/2602.08971)

4. **A cheap rollout can still be an expensive project.** A public L40S rate of $1.09/h is small beside days of engineering. Under this report’s assumptions, extending integration from 32 to 80 hours consumes $3,600 of pilot gross profit. [Runpod](https://www.runpod.io/gpu-models/l40s) · [asset workflow](https://developer.nvidia.com/blog/5-steps-to-create-simready-assets-for-robotics-with-frontier-ai-models)

5. **The entry service and the venture opportunity are different bets.** The first may pay for itself on avoided rework. The second requires repeatable release testing across sites, permission to retain outcome data and much lower incremental labor. The $11M base spending scenario is conditional, with eligibility and project size still unverified. [IFR shipment anchor](https://ifr.org/ifr-press-releases/news/global-sales-of-professional-service-robots-surge-24-percent)

## Top five open questions

1. Which party lost money on the last failed acceptance test and can approve an independent $7,500 pilot this quarter?

2. Which installed AMR controllers can be run or queried under a customer’s commercial permissions, at the required control rate and fidelity?

3. How many meaningful physical failures occur in a representative holdout, and which can the existing OEM simulator already predict?

4. What fraction of adapter, calibration and scenario work survives a second site or firmware release? Can delivery fall below 22 hours?

5. Can buyers grant rights to anonymized outcomes and purchase recurring tests, and how many eligible projects does one SEA integrator actually complete per year?

# Ten people or companies worth interviewing

**Suggested order · J/M.** Run the first three as buyer/channel discovery. Use the technical and investor conversations to challenge the result. Ask every prospective commercial partner to distinguish the end user, budget owner and entity signing acceptance.

| Interview | What to request |
| --- | --- |
| 1 · A past SEA automotive-supplier customer reachable through your AMR network | Ask the plant automation manager for a redacted site acceptance checklist, the last blocked handover and the name of the person who bore the cost. The lead comes from your stated deployment background. |
| 2 · OMRON Asia Pacific system-integrator partner | Ask a partner serving Indonesia or Thailand to show one acceptance report, the fleet simulator result and a problem it missed. Ask what data an outside evaluator could receive. [Partner program](https://www.omron-ap.com/system-integrator-partner/) · [fleet simulator](https://assets.omron.eu/downloads/latest/manual/en/md-series_platform_users_manual_en.pdf?v=2#page=73) |
| 3 · BMW Group Munich seat-production logistics team | Ask a plant-side implementation owner how docking or throughput deviations affect acceptance and whether independent evidence would change a supplier decision. [Documented plant use](https://www.idealworks.com/en/blog/amrs-take-a-front-seat-in-logistics-automation) |
| 4 · Charbel Abi Hana, Idealworks | Request the four-scenario test protocol, the cost of constructing the twin and the cases in which production navigation still won. [Industrial navigation paper](https://arxiv.org/abs/2610.28432) · [researcher profile](https://charbelabihana.com/portfolio/) |
| 5 · Florian Pestoni, InOrbit | Ask which real/sim mission comparisons customers use repeatedly, which integrations block scale and what outcome customers pay for. [InOrbit missions †](https://www.inorbit.ai/press/inorbit-robops-sim) · [founder †](https://www.inorbit.ai/press/series-a-investment) |
| 6 · Vivek Jaiswal, Trekion | Use the existing relationship to examine capture-to-calibration labor and ownership of derived scenarios. Ask for a fixed-price partner quote for one zone. [Trekion](https://trekion.ai/about) |
| 7 · Bifrost AI, Manifold product lead | Ask how much demand comes from public suites versus customer-owned scenarios, and whether buyers request a physical acceptance threshold. [Manifold](https://www.bifrost.ai/) |
| 8 · Robocurve, evaluation research lead | Ask how they budget physical test time, keep paid evaluation independent and avoid test leakage. Compare their unit of sale with an integrator project. [Company and tools](https://robocurve.org/) · [funding](https://robocurve.org/blog/seed-raise/) |
| 9 · Pranav Atreya, RoboArena | Ask for the smallest credible blind paired comparison and practical handling of disagreement, reset bias and rater variability. Accessible through the Berkeley robotics community. [RoboArena](https://robo-arena.github.io/) |
| 10 · Seth Winterroth, Eclipse | Ask what retained data, renewal signal and gross-margin evidence would make an independent testing product investable alongside integrated robotics companies. [Partner profile](https://eclipse.capital/team/seth-winterroth) · [Genesis thesis](https://eclipse.capital/blog/general-purpose-robotics-is-a-systems-problem) |
