# Sell the evidence, not the simulator

*A decision-grade report on robotics simulation as a wedge for a physical-AI deployment, benchmark and eval company. Research cut-off: December 8, 2026.*

## Executive summary (the verdict)

**A simulation product is not the wedge. Evaluation evidence built on simulation is.** [Opinion, M–H]

- **The engine is free.** Isaac Sim/Lab are Apache 2.0 ([FAQ](https://docs.isaacsim.omniverse.nvidia.com/latest/common/license-faq.html)). NVIDIA's docs say Omniverse has been free for production since May 2026 ([licensing](https://docs.omniverse.nvidia.com/ov/latest/common/NVIDIA_Omniverse_License_Agreement.html)), though a product page conflicts (Section 4).
- **Pure-play sim vendors have stalled.** US sim and synthetic-data vendors have not raised since 2021–2024, while 2026 capital went to model owners ([Forbes](https://www.forbes.com/sites/josipamajic/2026/06/30/world-model-startups-raise-3-billion-vcs-bet-beyond-llms/)).
- **Evaluation is the one consensus use of sim, and its proof expires.** SIMPLER's sim-to-real Pearson fell from 0.92 to ~0.40 on 2026 VLAs ([arXiv 2606.10366](https://arxiv.org/html/2606.10366v1)). Dyna went from ~100% in-house to 46%/87% at customer sites ([Dyna-2](https://www.dyna.co/dyna-2)).
- **The deployment end is unowned.** No one owns site acceptance, change re-validation or simulation evidence for certifiers and insurers. The EU Machinery Regulation (from 20 Jan 2027, [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2023/1230/2026-07-27/eng)) adds a hard deadline.
- **The pool is small.** It is worth hundreds of millions of dollars, not billions [Est, L–M].
- **Recommendation:** use sim as an internal engine. Test (1) change re-validation and acceptance evidence for AMR/mobile-robot integrators and (2) a sim-to-real correlation audit for VLA/humanoid labs. Both build one asset: paired sim-vs-real outcomes.

**How to read the labels.** **[Fact]** means a primary or named source reports it. **[Est]** means an analyst, vendor or third-party estimate, or my own arithmetic (marked "calc"). **[Opinion]** means a thesis, either the source's or mine. Confidence is **H/M/L**. **[>12mo]** marks a source dated before Dec 8, 2025. **[Unverified]** marks claims backed by only one weak source, or by sources that conflict. Vendor performance claims are vendor statements unless stated otherwise.

---

## 1. Where the layer lives in the stack

### Simulation is the hub, but the hub is not where the money settles

In 2026 simulation sits at the centre of the physical-AI stack. It takes in real-world inputs: CAD/BIM files, phone and LiDAR scans, teleop demos and fleet failure logs. It puts out synthetic trajectories, RL-trained low-level controllers and evaluation verdicts.

NVIDIA's "three-computer" framing maps the stack as **DGX for training, Omniverse and Cosmos on RTX PRO servers for simulation, and Jetson AGX Thor for on-robot inference** ([NVIDIA Blog](https://blogs.nvidia.com/blog/three-computers-robotics/)) [Fact, H] [>12mo]. Through 2026 NVIDIA added more pieces:

- the Newton 1.0 physics engine (a Linux Foundation project co-founded with Google DeepMind and Disney Research)
- Cosmos 3 world models
- GR00T N1.7 with a commercial licence, and a GR00T N2 "world action model" preview promised by year-end
- controller-level integrations with FANUC, ABB, YASKAWA and KUKA, which together have more than 2M installed robots

Sources: [NVIDIA Newsroom, Mar 2026](https://nvidianews.nvidia.com/news/nvidia-and-global-robotics-leaders-take-physical-ai-to-the-real-world); [NVIDIA Technical Blog](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/) [Fact, H]. Whether GR00T N2 and Cosmos 3 actually shipped by December 2026 was not confirmed.

The pattern is a two-layer robot brain. **The lower layer is the body: low-level locomotion and whole-body controllers, now trained almost entirely in simulation.** Figure's Helix 02 "System 0" was trained in more than 200,000 parallel simulated environments ([Figure](https://www.figure.ai/news/helix-02)). Agility's sub-1M-parameter "motor cortex" was learned purely in Isaac Sim ([Agility](https://www.agilityrobotics.com/content/training-a-whole-body-control-foundation-model)) [>12mo]. Boston Dynamics trains Atlas over millions of GPU-parallel simulated hours ([Boston Dynamics](https://bostondynamics.com/blog/training-a-humanoid-robot-for-hard-work/)) [all Fact, H].

**The upper layer is skills: VLA manipulation, trained mainly on real teleop, human video and on-robot RL.** Physical Intelligence ran all of π*0.6's RL on real systems ([Sequoia podcast](https://sequoiacap.com/podcast/training-general-robots-for-any-task-physical-intelligences-karol-hausman-and-tobi-springenberg)). Gemini Robotics 1.5 trains on real multi-embodiment data and uses MuJoCo for evaluation, not training ([arXiv 2510.03342](https://arxiv.org/html/2510.03342v3)) [Fact, H] [>12mo].

So sim's guaranteed market is the lower layer of every humanoid stack, plus evaluation. In the upper layer, sim is fighting teleop, human video and world models for training share [Opinion, M].

### Stack map

```
 LAYER                         WHAT CROSSES THE BOUNDARY                 WHO OWNS IT (Dec 2026)               VALUE CAPTURE
 ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
 [8] DEPLOYMENT / FLEET OPS    sites, WMS, SAT, management-of-change     Robot OEMs (Agility, Locus, Geek+,   HIGH: owns the
     (warehouses, factories)   │ failure logs, layout/map/firmware/      Hai), integrators, KION/Dematic,     customer and the
                               │ model changes, CAD/BIM                  Siemens, Accenture                   data loop
                               ▼                         ▲ readiness verdicts, acceptance + safety evidence
 [7] EVAL / BENCHMARK /        rank checkpoints, gate releases, site     In-house lab teams; NVIDIA Isaac     UNOWNED: evidence
     READINESS  <== WEDGE      acceptance, re-validation, safety case    Lab-Arena + Halos (free); Lightwheel, that survives a
                                                                         Bifrost, Antioch, Applied Dana;      skeptic
                                                                         TÜV SÜD / SGS / UL (certify)
                               ▲ policies in / verdicts out              │ failures replayed into sim (L8→L5: largely unbuilt)
 [6] FOUNDATION MODELS         VLAs, world-action models                 PI, Google DeepMind, NVIDIA GR00T,   HIGH for leaders
     ("brain")                                                           Figure, Skild, 1X, Tesla, Genesis
                               ▲ synthetic trajectories, RL controllers, co-training data
 [5] SIMULATION / SYNTHETIC    physics, rendering, digital twins,        NVIDIA (Isaac, Newton, Cosmos,       LOW for engines
     DATA / WORLD MODELS       assets, generative worlds                 Omniverse: free); GDM MuJoCo (free); (free); MEDIUM for
     (the hub)                                                           Lightwheel (assets); world-model     calibrated assets
                                                                         labs; industrial suites (paid seats) and twins
                               ▲ demos, scans, CAD, human video, failure states
 [4] DATA / TELEOP / VIDEO     teleop, egocentric video, mocap           Scale, Mecka, Encord, in-house       MEDIUM-HIGH
                                                                         teleop fleets
 [3] MIDDLEWARE                ROS 2 / Nav2, Isaac ROS, SIL bridges      ROS 2 / Gazebo (open), Intrinsic     LOW (commons)
                                                                         Core, NVIDIA Isaac ROS
 [2] COMPUTE                   DGX / RTX PRO (train, sim), Jetson Thor   NVIDIA (plus Tesla in-house chips)   HIGH (NVIDIA)
 [1] HARDWARE                  arms, AMRs, humanoids, sensors            FANUC/ABB/KUKA/YASKAWA, Unitree,     MEDIUM
                                                                         Agility, BD, Chinese AMR vendors
```

How the layers connect: real data from layers 4 and 8 goes into sim (layer 5). Sim produces synthetic data and controllers for models (layer 6). Models are scored in evaluation (layer 7), in sim or on real robots, before going to deployment (layer 8). In theory, deployment failures flow back into layers 4 and 5. In practice that last return path is the least built [Opinion, M], based on [NVIDIA Mega blueprint](https://blogs.nvidia.com/blog/mega-omniverse-blueprint/) [>12mo] and [Dyna](https://www.dyna.co/research/scaling-customer-deployments).

### Who owns each boundary

| Boundary | What crosses it | Owner today | Open for a startup? [Opinion, M] |
|---|---|---|---|
| Hardware ↔ on-robot compute | inference, controllers | NVIDIA Jetson Thor (Atlas, many humanoids); arm OEMs integrating Jetson into controllers ([NVIDIA](https://nvidianews.nvidia.com/news/nvidia-and-global-robotics-leaders-take-physical-ai-to-the-real-world)) | No |
| Middleware ↔ sim | ROS 2 nodes, software-in-the-loop | Open source. One example: an Isaac Sim policy exported to ONNX, tested in Gazebo via ROS 2, then deployed zero-shot ([arXiv 2501.02902](https://arxiv.org/abs/2501.02902)). Intrinsic Core ships "simulation services, powered by Gazebo" ([Intrinsic](https://www.intrinsic.ai/blog/posts/introducing-intrinsic-core)) | Low (a commons) |
| Data → sim (real-to-sim) | scans, CAD, assets, calibration | NVIDIA NuRec (free), Lightwheel SimReady, PTC Onshape→Isaac, Parallax Worlds, World Labs | Medium: per-site labour persists |
| Sim → models | synthetic trajectories, RL controllers | NVIDIA GR00T-Mimic/Dreams; in-house teams at labs | Low |
| Models → eval | checkpoints, regression | In-house teams; Isaac Lab-Arena (free); Lightwheel RoboFinals; Bifrost Manifold | Medium: **correlation evidence is unowned** |
| Eval → deployment | readiness, SAT, safety evidence | Applied Intuition Dana (AV-first); NVIDIA Halos; TÜV/SGS; vendor commissioning teams | **High for learned manipulation and multi-vendor AMR sites** |
| Deployment → sim | failure replay, change re-validation | Nobody does this end to end; Dyna does it in-house | **High** |

### Where value accrues: published views lean toward the closed loop

Investor theses broadly agree that the engine is a complement and the loop is the prize. All of the following are opinions.

- **Activant** calls simulation "the strongest complement in the stack and the weakest thing to own outright" if the sim-to-real gap stays open. It argues NVIDIA sells the multiplier to everyone ([Activant](https://activantcapital.com/pdfs/activant-research-no-common-crawl-for-robots.pdf)) [Opinion, M].
- **Boundless Ventures** says the most defensible layer is the "eval-and-deployment flywheel": regression testing, observability and supervised teleop. It expects simulation to concentrate around a few leaders ([Boundless](https://www.boundlessvc.com/writing/physical-ai-series/who-owns-the-assembly)) [Opinion, M].
- **Bessemer** expects full-stack players to capture near-term value. It also says simulators will stay essential for structured evaluation ([Bessemer, Apr 2026](https://www.bvp.com/atlas/bessemer-predicts-robotics-and-physical-ai); [Bessemer, Mar 2026](https://www.bvp.com/atlas/can-world-models-unlock-general-purpose-robotics)) [Opinion, M].
- **Decasonic** argues that value moves to the layers that "route, evaluate, and deploy" intelligence. It has portfolio conflicts ([Decasonic](https://www.decasonic.com/perspectives/value-accrual-in-physical-ai)) [Opinion, M].
- **a16z is the steelman for sim-as-infrastructure.** It argues that simulation scales with compute rather than labour, so investment there has outsized leverage across the ecosystem ([a16z](https://a16z.com/frontier-systems-for-the-physical-world/)) [Opinion, M].

The synthesis: a simulation business captures value when it is tied to a loop, meaning evaluation and regression, per-site bring-up, or failure replay. Selling seats or synthetic data on its own runs into NVIDIA's free stack [Opinion, M–H].

---

## 2. Competitive landscape

### Eight categories, one pattern: everyone now builds on top of NVIDIA

The landscape has reorganised around a free NVIDIA core. Siemens, Dassault, Synopsys/Ansys, PTC, Rockwell, Unity, Visual Components, CARLA and AWS all announced Omniverse or Isaac integrations in 2026, as noted in the vendor profiles below [Fact, H; synthesis M]. AWS retired RoboMaker on Sep 10, 2025 ([AWS docs](https://docs.aws.amazon.com/robomaker/latest/dg/simulation-running.html)) [>12mo]. Microsoft archived AirSim and discontinued Project AirSim in 2025 ([Microsoft Research](https://www.microsoft.com/en-us/research/project/aerial-informatics-robotics-platform/); [IAMAI](https://iamaisim.com/)) [Fact, H]. Cloud providers are now channels, not competitors.

**A. Platform vendors**

| Player | Product and business model | Customers / traction | Strengths | Gaps |
|---|---|---|---|---|
| NVIDIA | Isaac Sim/Lab (Apache 2.0), Omniverse (free since May 2026 per docs), Newton, Cosmos, GR00T, Isaac Lab-Arena, Halos. Earns from GPUs plus optional NVIDIA AI Enterprise support at $4,500/GPU/yr ([pricing guide](https://docs.nvidia.com/ai-enterprise/planning-resource/licensing-guide/pricing/)) [Fact, H] | Named users include 1X, AGIBOT, Agility, Boston Dynamics, Figure, Skild, FieldAI, KION/GXO, Samsung ([NVIDIA](https://nvidianews.nvidia.com/news/nvidia-and-global-robotics-leaders-take-physical-ai-to-the-real-world)). Says "physical AI" revenue will exceed $25B in FY27 (not a reported segment) ([transcript](https://exa.ai/library/organization/k21t0xmvy7z/earnings/ysljkbtkf6s/transcript); [caveat](https://www.ctrltechdaily.com/nvidia-physical-ai-revenue-q3-fy2027-disclosed/)) | Present at every boundary; sets standards (SimReady, Newton, Halos) | Not neutral; no teleop, real-world eval network or fleet ops. Its adoption lists often mean partial use [Opinion, M] |
| Google DeepMind (MuJoCo) | MuJoCo 4.0 (Nov 2026), MuJoCo Warp, Playground. Free (Apache 2.0) | ~3.6M PyPI downloads/month, 16K+ GitHub stars ([GitHub #3773](https://github.com/google-deepmind/mujoco/discussions/3773)) [Fact, H] | De facto rigid-body semantics; `mujoco.sysid` for sim-to-real | Fast mode needs an NVIDIA GPU ([mujoco_warp](https://github.com/google-deepmind/mujoco_warp/)); no commercial support |
| Unity | Unity Industry at $4,950/seat/yr; Simulation Pro in early access since Sep 22, 2026 ([Unity](https://unity.com/products/unity-industry); [blog](https://unity.com/blog/unity-simulation-pro-early-access)) | KITECH, Medtronic, TIER IV, Seiko Epson, SpiraTec | Tooling, CAD workflows | Customer examples predate the package and have not been independently tested ([Robot24](https://robot24.com/unity-opens-simulation-pro-early-access-for-robotics-developers)) |
| Epic / Unreal | $1,850/seat/yr non-runtime, or 5% royalty ([license](https://www.unrealengine.com/en-US/license)) | CARLA, Duality, SAS/Georgia-Pacific AGV pilot ([Epic](https://www.unrealengine.com/spotlights/ue5-is-becoming-the-platform-of-choice-for-robotics-simulation)) | Rendering, ecosystem | Not robot-native |

**B. Open-source engines (all free)**

| Engine | Status, Dec 2026 | Strength | Gap |
|---|---|---|---|
| Newton (Linux Foundation) | 1.0 GA in Mar 2026; MuJoCo Warp, Kamino, VBD deformables, iMPM granular, hydroelastic contact ([NVIDIA](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/)) | Contact-rich industrial tasks; neutral governance | Adoption beyond vendor-named users not verified |
| Isaac Lab 3.0 | GA Oct 2026; multi-backend, "kit-less" ([release](https://github.com/isaac-sim/IsaacLab/releases/tag/v3.0.0)) | Industrial default; its paper drew 544 citations in about 13 months ([arXiv 2511.04831](https://arxiv.org/abs/2511.04831); count via OpenAlex) | Users report steep learning curve, crashes and API churn ([forum](https://forums.developer.nvidia.com/t/2025-feedback-request-from-isaac-sim-users/322175/44)) [>12mo] |
| Gazebo / Intrinsic Core | Jetty LTS; Intrinsic Core open-sourced Sep 2026 ([Gazebo](https://gazebosim.org/docs/latest/releases/); [Intrinsic](https://www.intrinsic.ai/blog/posts/introducing-intrinsic-core)) | ROS 2 native; AMR teams know it | No GPU vectorisation |
| Genesis | Active; Taichi-based | Fast on articulated arms in an independent test | ~21x slower than Isaac Lab on a contact-heavy test ([GPUSimBench](https://arxiv.org/abs/2607.13059)) |
| ManiSkill3 / SAPIEN, Drake, CARLA | Mature / monthly releases / CARLA 1.0 on Nov 17, 2026 ([CARLA](https://carla.org/2026/11/17/release-1.0/); [Drake](https://drake.mit.edu/release_notes/release_notes.html)) | Visual RL; contact-rich planning; AV | Niche |
| PyBullet, Webots | Maintenance mode / stalled releases ([physicalfleet](https://physicalfleet.io/physical-ai-simulation/pybullet); [Robotics Field Guide](https://www.roboticsfieldguide.com/reference/software/)) | Teaching | Fading |

**C. Synthetic data and sim-as-a-service startups**

| Player | Product / model | Customers / traction | Strengths | Gaps |
|---|---|---|---|---|
| Lightwheel (Beijing + US) | SimReady assets, Real2Sim2Real, synthetic data, EgoSuite, RoboFinals eval; data priced per data-hour ([RobotScope](https://robotscope.net/companies/lightwheel-intelligence/)) | Reported customers include NVIDIA, Google DeepMind, Figure, 1X, ByteDance, Toyota, Bosch [Fact, M, aggregator]. **Q1 2026 orders conflict: ~$100M (English press release) vs CNY 550M (~$76M) (Chinese communications), unreconciled** ([DClaw](https://dclawai.com/en/reports/lightwheel-physics-ai-2026/)) | Deepest NVIDIA integration (co-developed Isaac Lab-Arena, calibrates Newton for Samsung cables) | China-domiciled, a geopolitical risk for US/EU buyers [Opinion, M]; opaque numbers |
| Parallel Domain | PD Replica, PD Sim, PD Forma (Nov 2026) | Toyota, Woven, Zenseact; some seven-figure contracts ([Bifrost comparison](https://www.bifrost.ai/blog/synthetic-data-platforms-compared/)) | Neural reconstruction from logs | AV heritage; last round Nov 2022 [>12mo] |
| Duality AI | Falcon (Unreal), per-seat pricing ([Duality](https://www.duality.ai/product)) | P&G, Honeywell, US Army XM30 | Defense twins | Team shrinking; last round 2021 [>12mo] |
| Bifrost | Stardust synthetic data; **Manifold eval at $6/GPU-hr** ([pricing](https://docs.manifold.bifrost.ai/pricing)) | US Air Force, NASA, Anduril; Korean home-robot trial | Most productised self-serve sim eval | Small capital base (~$9.7–13.7M) |
| Rendered.ai, SKY ENGINE | PaaS at $5k–15k/month ([Rendered.ai](https://rendered.ai/pricing/)); vision synthetic data | Earth observation; automotive in-cabin | — | Not robotics-focused; small |
| Hillbot | SAPIEN/ManiSkill3-based sim and data, now building robots ([21jingji](https://www.21jingji.com/article/20260413/herald/4d88d8a81b863d260efb042da8f511ed.html)) | No named paying customers found | Academic pedigree | Drifting toward full-stack; CTO reportedly leaving |
| Physicl; N.dot.light | 10k ground-truth 3D environments; SimReady asset generation | Meta, World Labs, Epic ([GlobeNewswire](https://rss.globenewswire.com/news-release/2026/11/6/3397485/0/en/physicl-raises-10-million-to-solve-physical-ai-s-edge-case-gap.html)); Hyundai, LG ([NdotLight](https://ndotlight.com/newsroom/n.dot.light-raises-about-10.6-million-to-scale-its-physical-ai-simulation-data-infrastructure)) | Fresh 2026 capital | Early |
| Casualties | Datagen shut down in Mar 2024 with about $20M left in the bank ([Startup Nation](https://finder.startupnationcentral.org/company_page/datagen-technologies)) [>12mo]. Synthesis AI was marked out of business ([PitchBook](https://pitchbook.com/profiles/company/434524-78)) | — | — | Warning signs for generic synthetic data |

**D. Digital twin and industrial simulation (paid seats survive here)**

| Player | Product / price | Strength | Gap |
|---|---|---|---|
| Siemens | Process Simulate X €10.1k–21.6k/user/yr; Plant Simulation X €4.9k–24.2k ([Siemens](https://www.siemens.com/en-gb/products/tecnomatix/offerings/compare-process-simulate-x-software/)). Digital Twin Composer on Omniverse. DI software revenue €7.2B in FY26 ([Siemens](https://press.siemens.com/global/en/pressrelease/outstanding-fiscal-2026-performance-industrial-ai-drive-future-growth)) | PLC emulation, installed base | Not built for learned-policy eval |
| Dassault DELMIA | Virtual twins; showed Agile Robots humanoids in an Audi twin ([Q3 call](https://investor.3ds.com/static-files/836f5d88-e042-43be-a085-f099ca534316)) | PLM depth | DELMIA revenue not broken out |
| Rockwell Emulate3D | Virtual commissioning; Omniverse integration announced Nov 2026 ([Machine Design](https://www.machinedesign.com/cad-cam-software/news/55420248/rockwell-automation-rockwell-integrates-emulate3d-virtual-twin-software-with-nvidia-omniverse)) | Hardware- and software-in-the-loop with PLCs | Hits performance caps on a single workstation |
| Visual Components / RoboDK | €13k/yr Premium ([VC](https://www.visualcomponents.com/de/blog/fertigungssimulation-worauf-du-2026-achten-solltest/)); $3,995 perpetual ([RoboDK](https://robodk.com/pricing)) | Offline programming tied to robot post-processors | Rule-based robots only |
| AMR vendor simulators (Locus, OTTO, Hai HaiQ) | Bundled into pre-sales and design ([Hai](https://www.hairobotics.com/solutions/haiq-software); [OTTO](https://ottomotors.com/blog/ama-design-stage-of-deployment/) [>12mo]) | Free to the customer; tied to the fleet manager | Single-vendor; little acceptance or change re-validation |
| FS Studio | Services: facility twins, sim-ready robots ([FS Studio](https://fsstudio.com/robotic-simulation-services/)) | Multi-engine delivery | Services margins |

**E. AV simulation and V&V moving into robotics**

Applied Intuition is the scale player. It raised a $600M Series F at $15B in Jun 2025 ([Applied](https://www.appliedintuition.com/blog/series-f)) [>12mo]. In Nov 2026 it was reported to be in talks to raise at about $30B, with a FY26 revenue target above $560M ([Investing.com](https://www.investing.com/news/stock-market-news/applied-intuition-in-talks-to-raise-15b-at-30b-valuation-bloomberg-reports-5019616)) [Fact, M]. In Jul 2026 it launched Dana, an agentic platform covering "evaluation, traceability and governance", with humanoids and warehouse robots listed as use cases ([Applied PR](https://www.appliedintuition.com/press-releases/applied-intuition-launches-dana)) [Fact, H].

Foretellix has the coverage-driven V&V method and NVIDIA Halos SAFE integration ([Foretellix](https://www.foretellix.com/nvidia-halos/)). It cut 18% of staff in Jan 2026 ([Ctech](https://www.calcalistech.com/ctechnews/article/hjjj7b6vzx)) and has no public robotics customers [Fact, H]. **These two are the most dangerous future entrants into robot deployment evidence. My guess is a 12–24 month window before Applied's robotics vertical matures** [Opinion, L].

**F. World-model labs.** World Labs (Marble; R2S2R engine), Decart (Oasis 3 API for policy evaluation), Odyssey, Runway (GWM Robotics, with 0.95 sim-real ranking correlation in its own study, [Runway](https://runway.com/research/accelerating-robot-policy-evaluation)), General Intuition, AMI Labs, and Moonlake, which explicitly sells "sim-real matched evaluation" ([Moonlake](https://www.moonlakeai.com/)). Google DeepMind (Veo/Genie), NVIDIA (Cosmos) and Meta (V-JEPA 2) keep theirs internal or open. Funding is in Section 8. Their strength is generality. Their gap is that robotics revenue is undisclosed and evaluators are trained on each lab's own data [Fact, H / Opinion, M].

**G. In-house sim at robot companies.** Tesla runs a neural world simulator ([Humanoids Daily](https://www.humanoidsdaily.com/news/tesla-ai-chief-details-unified-world-simulator-for-fsd-and-optimus)) [>12mo]. Waymo has its Genie 3-based World Model ([Ars Technica](https://arstechnica.com/google/2026/02/waymo-leverages-genie-3-to-create-a-world-model-for-self-driving-cars/)). Boston Dynamics, Amazon Robotics (a dedicated simulation team on Isaac Lab, [Amazon job](https://www.amazon.jobs/en/jobs/10470562/applied-scientist-ii-robotics-simulation-amazon-robotics-r-d)), Agility, Figure, 1X, Skild and Genesis AI also keep sim in-house ([TechCrunch](https://techcrunch.com/2026/05/06/khosla-backed-robotics-startup-genesis-ai-has-gone-full-stack-demo-shows/)). **The best-funded players treat sim and eval as a competitive weapon and will not buy them. The third-party market is the long tail plus anyone who needs neutrality** [Opinion, M–H].

**H. The eval and readiness layer: direct competitors for our thesis**

| Player | What it sells | Buyer | Funding / traction | Gap we could exploit |
|---|---|---|---|---|
| NVIDIA Isaac Lab-Arena | Open-source policy eval; 40x faster in parallel (0.76 h vs 34.9 h) ([NVIDIA](https://developer.nvidia.com/blog/simplify-generalist-robot-policy-evaluation-in-simulation-with-nvidia-isaac-lab-arena/)) | Labs | Free | No correlation evidence and no customer-specific twins |
| NVIDIA Halos for Robotics | Safety system plus an ANAB-accredited inspection lab; Agility is the first adopter ([NVIDIA](https://nvidianews.nvidia.com/news/nvidia-announces-halos-for-robotics-the-industrys-first-full-stack-safety-system-for-physical-ai)) | OEMs | — | NVIDIA-stack only; aimed at large OEMs |
| Lightwheel RoboFinals | 100-task industrial sim benchmark; promises a sim-real correlation dataset ([Lightwheel](https://www.lightwheel.ai/robofinals)) [>12mo, Dec 4, 2025] | Frontier labs | See C | No published correlation results; China-based |
| Bifrost Manifold | Hosted eval, failure clustering, $6/GPU-hr | Research labs | ~$10M raised | Small; lab-focused |
| Antioch | "Verifier for physical AI": calibrated sim plus continuous eval; $32M Series A ([Antioch](https://antioch.com/blog/series-a)) | AV, agriculture, drones | $40.5M total | Perception and AV-first |
| Moonlake | Sim-real matched eval, Robotics Intelligence Index | Labs, deployers | $28M seed [>12mo] | Early |
| Robocurve; Positronic; SafeWorld | Independent real-robot eval ([RobotToday](https://robottoday.com/suppliers-discovery/robocurve)); PhAIL leaderboard ([Startup.eu](https://www.startup.eu/investments/positronic-robotics-2-m-pre-seed-09-2026)); browser safety-scenario sim ([Robot Report](https://industrialcorp.beehiiv.com/p/safeworld-robot-safety-simulation-stealth-launch)) | Labs / public; deployers | $10M / $2M / $12.2M seeds (2026) | SafeWorld says its output does not establish certification |
| Fern, Midcentury, Parallax Worlds | Teleop-trained world-model eval; Matrix eval platform; iPhone-to-twin stress tests ([Parallax](https://www.goerie.com/press-release/story/45670/parallax-worlds-raises-49m-to-stress-test-robots-before-they-hit-the-factory-floor/) [>12mo]) | Labs; factories | ~$0.6M / $15M / $4.9M | Very early |
| RoboChallenge, RoboArena, RoboColosseum, AutoEval | Shared real-robot eval infrastructure | Community | Free or subsidised | No revenue model |
| TÜV SÜD + Accenture | "Physical AI Safety Suite" concept ([MarketScale](https://www.marketscale.com/industries/industrial-iot/tv-sd-says-simulated-robot-safety-checks-could-start-production-up-to-30-sooner)) | Large enterprises | Concept | Not a product yet; enterprise-only |

Certisto markets a signed "Real-World Readiness Certificate", but its customer names could not be matched to real companies. It is excluded as **[Unverified]** ([Certisto](https://www.certisto.com/)).

### Positioning matrix

| | **Sells inputs** (engines, assets, synthetic data, twins) | **Sells evidence** (verdicts, correlation, acceptance, certification) |
|---|---|---|
| **R&D / lab buyer** | NVIDIA Isaac/Cosmos/Newton, MuJoCo, Lightwheel assets and data, Scale/Encord, world-model labs, Hillbot, Physicl. *Crowded and largely free.* | Isaac Lab-Arena (free), Lightwheel RoboFinals, Bifrost Manifold, Moonlake, Runway GWM, Fern, Midcentury, Robocurve, Positronic, RoboArena/RoboChallenge. *Crowding fast; correlation evidence still unproven.* |
| **Deployment / enterprise buyer** | Siemens, Dassault, Rockwell, Visual Components, RoboDK, FS Studio, Parallax Worlds, AMR vendor simulators. *Paid seats, but rule-based robots.* | Applied Dana (AV-first), Foretellix (AV), NVIDIA Halos, TÜV SÜD/Accenture (concept), SafeWorld, SGS/CertX (certify, don't build). **White space: learned manipulation and multi-vendor AMR acceptance and change re-validation outside AV.** |

The bottom-right box is where a deployment, benchmark and eval company should play. The top-right box is where it can earn credibility and a correlation dataset [Opinion, M].

---

## 3. Technology landscape

### Physics engines consolidated around MuJoCo semantics and Newton

The biggest technical change of the past 12 months is consolidation. **Newton 1.0 went GA at GTC in March 2026 as a Linux Foundation project.** MuJoCo Warp is its main solver, alongside Disney's Kamino, VBD for cables and cloth, implicit MPM for granular media, and SDF/hydroelastic contacts for tight-tolerance insertion ([NVIDIA](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/)) [Fact, H].

Isaac Sim 6.0 (June 2026) supports only Newton's MJWarp solver among Newton's options ([NVIDIA forum](https://forums.developer.nvidia.com/t/isaac-sim-6-0-general-availability/372621)). Isaac Lab 3.0 (GA Oct 2026) runs Newton/MJWarp, OVPhysX or Isaac Sim PhysX under one task API, and most workflows no longer need Isaac Sim installed ([release](https://github.com/isaac-sim/IsaacLab/releases/tag/v3.0.0)) [Fact, H]. Google DeepMind shipped MuJoCo 4.0 in November 2026, adding speculative contacts against tunnelling and elasto-plasticity ([changelog](https://mujoco.readthedocs.io/en/4.0.0/changelog.html)). Version 4.0.1 had to fix a solver bug that caused "wrong accelerations and divergence" ([4.0.1](https://mujoco.readthedocs.io/en/4.0.1/changelog.html)) [Fact, H]. That is a reminder that simulator versions themselves are a regression risk an eval company has to track.

| Engine | Late-2026 status | Best for | Conf. |
|---|---|---|---|
| Newton 1.x | GA; Isaac Lab 3.0 targets 1.6.1 | Contact-rich manipulation, cables, granular | H |
| Isaac Lab 3.0 / Isaac Sim 6.x | GA; Isaac Sim 6.2 Oct 2026 | Industrial default; RL plus photoreal sensors | H |
| MuJoCo 4 / MJWarp / Playground | Active; `mujoco.sysid` for system ID ([GitHub](https://github.com/google-deepmind/mujoco/discussions/3773)) | Locomotion, research, sim-to-real | H |
| Genesis | Active; custom Taichi backend | Fast articulated stepping | M |
| ManiSkill3 (PhysX) | Mature | GPU visual manipulation | M |
| Drake | ~Monthly releases | Contact-rich planning, model-based design | H |
| Gazebo Jetty | LTS to 2031 per docs | ROS 2 / AMR software-in-the-loop | H |
| PyBullet, Webots, Isaac Gym | Maintenance / stalled / superseded | Legacy | M |

### Rendering trades photorealism against throughput, and learning now dominates wall-clock time

Isaac Lab 3.0 makes physics, rendering and visualisation independent choices: "Newton Warp's high throughput or OVRTX's photorealistic visuals" ([NVIDIA forum](https://forums.developer.nvidia.com/t/nvidia-isaac-lab-3-0-now-available/387360)) [Fact, H]. Realistic cameras are the cost driver. Isaac Lab's own paper reports the USD camera running out of memory above **48 parallel cameras on an RTX Pro 6000**, while tiled cameras scale to thousands of environments ([arXiv 2511.04831](https://arxiv.org/html/2511.04831)) [Fact, H] [>12mo].

In MuJoCo Playground's pixel-based PPO, physics, rendering and inference together are only 9–43% of training time. The bottleneck has moved "from collecting data to processing it" ([arXiv 2502.08844](https://arxiv.org/pdf/2502.08844)) [Fact, H] [>12mo]. Gaussian splats are now a rendering primitive inside simulators. Newton's tiled camera renders them, and Re3Sim budgets 26.6 ms of physics plus 12.9 ms of splat rendering per step ([arXiv 2502.08645](https://arxiv.org/html/2502.08645v4)) [Fact, H].

**Implication: raw simulation speed is no longer the scarce resource. Fidelity, calibration and scene construction are** [Opinion, M–H].

### GPU-parallel speed claims fall apart under independent testing

Vendor throughput numbers are not comparable across sources. Substeps, self-collision, idle robots, renderer type and whether "FPS" includes learning time can each move results by 10–100x [Opinion, H].

The reference case is Genesis. Its 43M FPS launch claim fell to **0.29M FPS (~150x lower) on a 4090** once a competitor corrected substeps, idle robots and collisions ([Stone Tao](https://stoneztao.substack.com/p/the-new-hyped-genesis-simulator-is)) [Fact, M] [>12mo; author is a competitor].

The July 2026 GPUSimBench paper (RTX 5070, physics only) gives a mixed picture ([arXiv 2607.13059](https://arxiv.org/abs/2607.13059)) [Fact, H for its conditions]:

| Simulator | Free-fall cubes (contact-heavy): FPS | Franka random actions: FPS |
|---|---|---|
| Genesis 0.3.11 | 2.23×10⁴ | **11.12×10⁶** |
| Isaac Lab 2.2.1 | **47.19×10⁴** | 1.85×10⁶ |
| MuJoCo Warp | 16.60×10⁴ | 3.54×10⁶ |
| MJX | 0.53×10⁴ | 1.91×10⁶ |
| ManiSkill 3.0.0b22 | 7.37×10⁴ | 0.149×10⁶ |

NVIDIA claims MuJoCo Warp is **252x faster than MJX for locomotion and 475x for manipulation** on an RTX PRO 6000 ([NVIDIA](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/)) [Est, M, vendor]. The independent consumer-GPU ratio is ~2x on Franka and ~31x on free-fall (calc from GPUSimBench). Hardware and versions differ, so this does not prove the vendor number wrong, but buyers should not plan on two to three orders of magnitude on commodity GPUs [Opinion, M].

**No vendor-neutral, regularly updated speed-and-fidelity leaderboard exists** [Opinion, M]. GAUGE (Aug 2026) found "no uniformly faithful physics engine" among Isaac Sim, Genesis and Newton ([arXiv 2608.05948](https://arxiv.org/abs/2608.05948)) [Fact, H].

### Neural and generative simulation: credible for ranking, not for physics

World models moved from demos to evaluation tools in 2025–26.

- **Cosmos.** NVIDIA's Predict 2.5 merges text-, image- and video-to-world in one model trained on 200M clips. It includes an action-conditioned robot variant ([Cosmos Lab](https://research.nvidia.com/labs/cosmos-lab/cosmos-predict2.5/)) [Fact, H].
- **Genie 3.** Google DeepMind's model generates 720p worlds at 24 fps that stay consistent "for a few minutes", and it needs TPU clusters to run ([DeepMind](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/) [>12mo]; [IEEE survey](https://ieeexplore.ieee.org/document/11663588)) [Fact, H/M].
- **Veo evaluator.** The Gemini Robotics team's Veo-based evaluator was validated against more than 1,600 real evaluations. It ranks policies well (Pearson 0.86, MMRV 0.06 on generalisation axes), but **underpredicts absolute success**, hallucinates small objects and limits rollouts to 8 seconds ([arXiv 2512.10675](https://arxiv.org/html/2512.10675)) [Fact, H].
- **Independent checks are sobering.** MiraBench scored 12 models against 16,000+ human judgments. It found that "visual fidelity is a poor proxy for action fidelity", that optimism bias is pervasive, and that scale does not reliably improve action following. One example: Cosmos-GR1-14B scored 15.4/100 on bias resistance. Each video takes 1–3.5 minutes on large GPUs ([arXiv 2605.29360](https://arxiv.org/html/2605.29360)) [Fact, H]. PolaRiS found the open Ctrl-World model mis-ranked policies because of hallucinations ([RSS 2026](https://doi.org/10.15607/rss.2026.xxii.062)) [Fact, H].
- **LeCun's critique.** He argues that pixel-level "world simulators" model too many details, and that world models should predict in an abstract representation space instead ([LinkedIn](https://www.linkedin.com/posts/yann-lecun_world-model-world-simulator-video-generation-activity-7426976812074807296-EA0g)) [Opinion, M].

### Real-to-sim reached "under an hour per tabletop scene"

Real-to-sim is now practical at tabletop and cell scale.

- **PolaRiS** builds an evaluation environment from a 2–5 minute phone video. It takes under 20 minutes of human effort and under an hour of wall time, and reached r = 0.98 on policy ranking across 600 real and 93,000 sim rollouts ([RSS 2026](https://doi.org/10.15607/rss.2026.xxii.062)) [Fact, H].
- **SimFoundry** (NVIDIA GEAR, Aug 2026) builds "digital cousins" from a single video in about 5 minutes per object. It reports mean Pearson 0.911 and MMRV 0.018 across 7 tasks and 5 policy families ([arXiv 2606.28276](https://arxiv.org/html/2606.28276v4)) [Fact, H; vendor-affiliated comparison].
- **NuRec.** NVIDIA's Omniverse NuRec reconstructs camera or LiDAR data into USD scenes, with a smartphone-to-Isaac-Sim tutorial ([NuRec](https://developer.nvidia.com/omniverse/nurec)) [Fact, H].

**Gap that matters to an AMR operator:** no source gave a time to build a sim-faithful twin of a whole warehouse or factory floor. Only table- and cell-level numbers exist [Fact, gap]. The one facility-scale data point is a consultancy case: an 8-month twin build for a 900,000 sq ft fulfilment centre ([Yalantis](https://yalantis.com/works/digital-twin-tech-for-3pl-provider/)) [Fact, M].

### Asset pipelines are lossy by design

OpenUSD Core Spec 1.0 was ratified in December 2025 ([AOUSD](https://aousd.org/news/core-spec-announcement/)) [Fact, H]. ROS REP 2006 states plainly that USD and robotics XML formats (URDF, SDF, MJCF) are mismatched paradigms and that conversions are inherently lossy, because USD lacks native schemas for transmissions and actuators ([REP 2006](https://reps.openrobotics.org/rep-0158-2006/)) [Fact, H].

NVIDIA's SimReady asset standard is "converging toward AOUSD ratification" but is not ratified, and lists deformables only as a future area ([SimReady FAQ](https://docs.omniverse.nvidia.com/simready/latest/simready-faq.html)) [Fact, H]. Generated articulated assets are usable only about 56% of the time ([ArtiWorld](https://arxiv.org/html/2511.12977)) [Fact, M] [>12mo]. Vendors admit the pain. Unity says customers "had to rebuild the robot by hand" ([Unity](https://unity.com/blog/unity-simulation-pro-early-access)), and PTC calls the CAD-to-sim handoff slow and manual ([PTC](https://www.ptc.com/en/news/2026/ptc-announces-onshape-nvidia-isaac-sim-workflow)) [Fact, H].

### Contact, deformables, fluids and tactile remain the hard frontier

The main blocker researchers name is the **action-dynamics gap** in contact-rich and deformable manipulation, not speed [Opinion, M–H, synthesised from surveys].

- A 2026 survey splits the sim-to-real gap into perception and action-dynamics components. It argues simulators should be judged by a Sim-to-Real Correlation Coefficient ([arXiv 2505.01458v3](https://arxiv.org/html/2505.01458v3)) [Fact, H].
- Tactile simulation must model sensor transduction as well as contact, and "reliable sim-to-real transfer remains an open challenge" ([Annual Review, Oct 2026](https://doi.org/10.1146/annurev-control-032125-030330)) [Fact, H].
- Product support for deformables and fluids is arriving but immature. Isaac Lab 3.0 demos VBD cable insertion and MPM liquid pouring, while SimReady does not yet cover deformables [Fact, H].
- Cables are described as "among the hardest objects to simulate reliably". That is why Samsung's cable-assembly program needs Lightwheel to calibrate Newton against real measurements ([NVIDIA](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/)) [Fact, H].

### Maturity snapshot

| Maturity | Capability | Evidence |
|---|---|---|
| Production-grade | Rigid-body locomotion and whole-body RL; facility layout and throughput sim; virtual commissioning | Figure, Agility, BD, Unitree; Siemens, KION/Dematic |
| Early production | Tabletop rigid-manipulation eval via real-to-sim; multi-backend Newton/Isaac Lab 3.0 | PolaRiS, SimFoundry; Gemini Robotics evaluates >90% of episodes in MuJoCo |
| Research / early access | Deformables, tactile, fluids in GPU RL; world models as evaluators; generative sim-ready assets | Veo eval, 1XWM, MiraBench caveats |
| Unsolved | Reliable absolute sim-to-real numbers for contact-rich deformable tasks; long-horizon action-faithful world models; facility-scale calibrated twins in hours | All sources above |

---

## 4. Unit economics

### The licence pool collapsed to zero; money sits in GPUs, assets, data and services

**Pricing and licensing.** NVIDIA's Omniverse licensing documentation states: "As of May 2026, Omniverse is freely available for both development and production use." It adds that software built with Omniverse may be freely redistributed. Paid NVIDIA AI Enterprise (NVAIE) now buys enterprise support plus an embedded licensing model for partners ([Omniverse Licensing](https://docs.omniverse.nvidia.com/ov/latest/common/NVIDIA_Omniverse_License_Agreement.html); [forum announcement, Jul 1, 2026](https://forums.developer.nvidia.com/t/nvidia-omniverse-licensing-change/375138)) [Fact, H]. Before the change, Omniverse production required NVAIE at $4,500/GPU/yr, $22,500 perpetual, or $1/GPU-hour on cloud marketplaces ([StorageReview](https://www.storagereview.com/news/nvidia-quietly-makes-omniverse-free-for-production-use)) [Fact, H].

> **Conflict to resolve before relying on it.** NVIDIA's Omniverse Enterprise product page still says the subscription is "$4,500 per GPU per year" ([nvidia.com](https://www.nvidia.com/en-us/omniverse/enterprise.md)). The Isaac Sim licence FAQ still says that redistributing Isaac Sim, or delivering it as a service to third parties, requires NVAIE ([Isaac Sim FAQ](https://docs.isaacsim.omniverse.nvidia.com/latest/common/license-faq.html)). **My read:** the licensing docs are the most recent statement, and the product page and FAQ are lagging. But this is unresolved, so confirm it with NVIDIA in writing [Opinion, M].
>
> **Why it barely matters for an evidence business:** under either reading, internal R&D is free. The same FAQ also says that selling simulation *outputs* (videos, reports, datasets) or custom USD assets needs no licence. The worst case is NVAIE at about $1/GPU-hr if we host Isaac Sim as a service for third parties ([NVIDIA pricing guide](https://docs.nvidia.com/ai-enterprise/planning-resource/licensing-guide/latest/pricing.html)). On AWS H100s ($6.88/GPU-hr) that adds about 14.5% (calc) [Est, M].

Paid seats survive where they tie into PLC emulation, robot post-processors and CAD:

| Tool | Price | Source |
|---|---|---|
| Siemens Process Simulate X | Essentials €10,096; Standard €15,520; Advanced €21,606 per user/yr | [Siemens](https://www.siemens.com/en-gb/products/tecnomatix/offerings/compare-process-simulate-x-software/) [Fact, H] |
| Siemens Plant Simulation X | €4,859–24,235 per user/yr | [Siemens](https://www.siemens.com/en-us/products/tecnomatix/offerings/compare-plant-simulation-x-software/) [Fact, H] |
| Visual Components Premium | €13,000/yr | [Visual Components](https://www.visualcomponents.com/blog/manufacturing-simulation-software-what-to-look-for-in-2026/) [Fact, H] |
| RoboDK Professional | $3,995 perpetual + $1,500/yr maintenance | [RoboDK](https://robodk.com/pricing) [Fact, H] |
| Unity Industry / Unreal | $4,950 / $1,850 per seat/yr | [Unity](https://unity.com/products/unity-industry); [Unreal](https://www.unrealengine.com/en-US/license) [Fact, H] |
| Rendered.ai synthetic data PaaS | $5,000–15,000/month | [Rendered.ai](https://rendered.ai/pricing/) [Fact, H] |
| Bifrost Manifold (sim eval) | $6/GPU-hr | [Manifold](https://docs.manifold.bifrost.ai/pricing) [Fact, H] |
| Lightwheel SimReady assets | ~$50–145 per asset; enterprise package unpriced | [simready.com](https://simready.com/) [Fact, M] |

The three-year cost gap is wide. RoboDK costs $6,995 over three years, while Process Simulate X Advanced costs €64,819, about 9x more (calc) [Est, H].

### Compute per run is cheap for skills and expensive for foundation models

| Workload | Compute | Cost at list prices (calc) | Source |
|---|---|---|---|
| Spot locomotion policy, Isaac Lab | ~4 h on RTX 4090 | $7.44 (AWS L40S proxy) – $13.44 (RTX PRO 6000) | [NVIDIA](https://developer.nvidia.com/blog/closing-the-sim-to-real-gap-training-spot-quadruped-locomotion-with-nvidia-isaac-lab/) [>12mo] |
| Humanoid sim-to-real locomotion (FastSAC) | 15 min on RTX 4090 | ~$0.47 | [arXiv 2512.01996](https://arxiv.org/pdf/2512.01996) |
| GR00T N1 pretraining | ~50,000 H100-hours | $100k (cheapest) – $615k (Azure) | [arXiv 2503.14734](https://arxiv.org/html/2503.14734) [>12mo] |
| OpenVLA training | ~21,500 A100-hours | ~$69k | [Epoch AI](https://github.com/epoch-research/robotic-manipulation-compute/blob/main/data/Robotics%20Models.csv) [>12mo] |
| π0.5 DROID fine-tune | ~384 H100-hours | ~$1,763 | [openpi](https://github.com/Physical-Intelligence/openpi/blob/main/examples/droid/README_train.md) |
| Cosmos-Predict2 2B clip | ~80 s on H100 PCIe | ~$0.08 per clip; 14B ≈ $0.30 | [Cosmos perf guide](https://nvidia-cosmos.github.io/cosmos-predict2/documentations/performance.html) |
| World-model replication of the RoboArena leaderboard | ~100 H100-hours | ~$220–690 (calc at $2.20–6.88/hr) | [RoboWorld, arXiv 2607.01060](https://arxiv.org/html/2607.01060v4) |

GPU prices vary 2–6x by provider. On-demand H100 runs about $2.00 (cheapest) to $12.29/GPU-hr (Azure) ([Lambda](https://lambda.ai/pricing); [CoreWeave](https://www.coreweave.com/pricing); [Data Center Census](https://datacentercensus.com/gpu-prices)). Reserved H100 contracts run $2.20–2.30 ([CheapestGPU](https://www.cheapestgpu.com/blog/nvidia-cosmos-3-gpu-requirements)) [Fact/Est, M]. **Implication: a sim-eval service's gross margin depends on reserved neocloud capacity, not on hyperscaler list prices. Compute is not where differentiation lives** [Opinion, M].

### Sim, real and teleop data cost: 1–3 orders of magnitude apart, but labs still buy real data

| Data type | Price per hour | Source |
|---|---|---|
| Raw egocentric video | ~$15–40/hr (rate cards); $20 raw / $30 annotated | [NeuralChain](https://neuralchainai.com/solutions/robot-data-collection-services-teleoperation-egocentric-capture/); [roboticsdatacompanies](https://roboticsdatacompanies.com/) [Fact, M, aggregator] |
| Managed teleop, APAC | single-arm $15–30; bimanual $40–80; full humanoid $80–150 | [DataX Power](https://www.dataxpower.com/blog/humanoid-robot-data-collection-cost) [Est, M, vendor] |
| All-in operator cost | $28–60 per teleop hour | [DexSet](https://dexset.ai/blogs/teleoperation-data-collection-robot-learning-complete-2026/) [Est, M] |
| US fully loaded benchmark | $118/hr | [Akmon Data](https://www.akmondata.com/blog/teleoperation-data-collection-staffing) [Fact, M] |
| US marketplace list | $450/hr VR arm teleop; $1,200/hr humanoid bimanual dexterous | [RobotTraining.jobs](https://robottraining.jobs/research/robot-training-data-prices) [Fact, M, aggregator] |
| Operator wages | PI $25/hr; Figure $32; 1X $28–46 | same source [Fact, M] |

NVIDIA's GR00T-Mimic pipeline generated 780,000 trajectories, equivalent to about 6,500 hours of human demos, in 11 hours ([NVIDIA](https://developer.nvidia.com/blog/building-a-synthetic-motion-generation-pipeline-for-humanoid-robot-learning/)) [Fact, H] [>12mo]. Collecting that in the real world would cost about **$0.2–0.4M at all-in operator rates, or $2.9–7.8M at US list prices**. Even an assumed 1,024 H100s for those 11 hours costs about $52k (calc, GPU count assumed) [Est, L].

Yet data companies are where revenue shows up. Mecka claims a $100M+ ARR run-rate and Humyn Labs $50M+ annualised ([roboticsdatacompanies](https://roboticsdatacompanies.com/)) [Fact, M, company-stated]. **Labs' willingness to pay for real data is proven. Their willingness to pay for sim licences is suppressed by free tooling** [Opinion, M–H]. Synthetic data's honest pitch is to multiply a small real seed, not to replace it. Co-training gains level off once real data is plentiful ([arXiv 2503.22634](https://arxiv.org/abs/2503.22634)) [Fact, H] [>12mo].

### Asset and environment costs are services-heavy

Assets cost about **$50–190 per object** off the shelf or scanned. SIM XR packs of 10 physical items plus their twins start at $1,900 ([SIM XR](https://simxr.tech/packs/)) [Fact, M]. Covering a 10,000-SKU warehouse at those rates would cost $0.5–1.9M (calc) [Est, M], while NVIDIA's free SimReady library has about 1,000 validated assets ([Rigyd](https://rigyd.com/best/3d-asset-sources-for-robotics-simulation/), vendor content) [Fact, L–M].

Facility twins are consulting projects:

- **One warehouse spatial twin:** $80k–200k plus $3k–8k/month, delivered in 10–16 weeks ([Silent Infotech](https://silentinfotech.com/blog/technology-solution-14/digital-twin-cost-771)) [Est, M].
- **A facility twin:** $500k–2M+, with 15–20% of the build cost per year in maintenance ([Gradion](https://gradion.com/en/blog/digital-twin-manufacturing-cost-roi)) [Est, M].
- **Integration share:** data integration is 30–35% of the build ([Silent Infotech](https://silentinfotech.com/blog/technology-solution-14/digital-twin-cost-771)) [Est, M].

On the return side, Ferrero's virtually commissioned high-bay warehouse went live in 13 weeks instead of 19, about 32% faster, with roughly 95% of errors found before the hot phase ([Siemens case](https://resources.sw.siemens.com/en-US/case-study-ferrero/)) [Fact, M].

### Evaluation cost is the clearest ROI story

Real-world evaluation is the line item that hurts.

- A full OpenVLA evaluation took more than 2,500 rollouts across three institutions and more than 100 hours of human labour ([AutoEval](https://arxiv.org/html/2503.24278v2)) [Fact, H] [>12mo].
- 1X says fully evaluating one humanoid policy takes "days to weeks" ([1X report](https://www.1x.tech/1x-world-model.pdf)) [Fact, H] [>12mo].
- TRI notes that 50 rollouts leave 20–30% confidence intervals ([TRI LBM](https://toyotaresearchinstitute.github.io/lbm1/)) [Fact, H] [>12mo].
- AutoEval runs about 850 episodes a day per real cell with 3 human interventions ([AutoEval](https://arxiv.org/html/2503.24278v2)).

A world-model replication of RoboArena costs about 100 H100-hours, a few hundred dollars ([RoboWorld](https://arxiv.org/html/2607.01060v4)) [Fact, H]. **The arbitrage, robot-hours and human-hours swapped for GPU-hours, is real. The product is the proof that the swap is valid for a given customer's task** [Opinion, M–H].

### Sales cycles and gross margins

| Metric | Figure | Source |
|---|---|---|
| Industrial / AV sales cycle | 6–18 months (Applied Intuition) | [Sacra](https://sacra.com/c/applied-intuition/) [Est, M] |
| Industrial pilots reaching scale | 30% | [McKinsey](https://www.mckinsey.com/capabilities/operations/our-insights/operations-blog/its-the-last-it-ot-mile-that-matters-in-avoiding-industry-40s-pilot-purgatory) [Fact, M] [>12mo, 2018] |
| PoCs reaching any production | 41% (16% enterprise-wide) | [Forrester/Rockwell](https://literature.rockwellautomation.com/idc/groups/literature/documents/br/tce-br002_-en-p.pdf) [Fact, M] [>12mo, 2020] |
| AI deals reaching production | 47% vs 25% for traditional SaaS (Menlo) | [Exponential Advisory](https://exponentialadvisory.io/insights/why-do-deep-tech-pilots-fail-to-convert-into-contracts) [Fact, M, secondary] |
| Software gross margin comparables | PTC 84% (licence 96%, professional services 1%); Ansys 89%; Unity 74% | [PTC](https://www.sec.gov/Archives/edgar/data/857005/000110465925124187/tm2526578d2_ars.pdf); [Ansys](https://www.globenewswire.com/news-release/2025/02/19/3029197/9777/en/ansys-announces-q4-and-fy-2024-financial-results.html/) [>12mo]; [Unity 10-K](https://www.sec.gov/Archives/edgar/data/1810806/000181080626000011/unity-20251231.htm) [Fact, H] |
| Applied Intuition gross margin | ~80% | [Forbes](https://www.forbes.com/sites/iainmartin/2026/02/12/applied-intuition-billionaires-plan-to-bring-self-driving-tech-to-everything-that-moves/) [Est, M] |

PTC says its services revenue fell by design, because it now uses partners to deliver services ([PTC annual report](https://www.sec.gov/Archives/edgar/data/857005/000110465925124187/tm2526578d2_ars.pdf)) [Fact, H]. **Implication: a twin-building or synthetic-data-as-a-service model will show blended margins well below software (I estimate 30–60%) unless scene construction is automated. Plan to productise the evidence layer and push scanning to partners** [Opinion, M].

### Willingness to pay by segment, including Southeast Asia

| Segment | Pays for today | Evidence of WTP | WTP for a sim/eval product [Opinion, M] |
|---|---|---|---|
| Frontier humanoid / VLA labs (~20) | Real data, eval headcount, robot-hours | Job posts for sim-to-real correlation owners at Maven, genki, Apptronik ($285k–340k MLOps) ([Greenhouse](https://job-boards.greenhouse.io/mavenrobotics/jobs/5456483008); [Ashby](https://jobs.ashbyhq.com/genki/00518336-abd4-418e-9909-e78aeac620ce/application); [physicalai.jobs](https://www.physicalai.jobs/apptronik/staff-software-engineer-ml)) | High for evidence and tooling that replaces in-house builds; low for licences; few buyers, faster cycles |
| Other funded humanoid / physical-AI startups (~150) | Free NVIDIA stack, small GPU budgets | VC Maps counts 172 humanoid-ecosystem companies ([VC Maps](https://vcmaps.com/maps/humanoid-robotics)) [Est, M, aggregator] | Medium; usage-priced |
| AMR / industrial integrators (global) | Seats at €4k–25k/yr; vendor-bundled sim | Prices in the table above | Medium; tied to capex projects and acceptance |
| **SEA integrators and 3PLs** | AMR hardware, fleet software, WMS integration | Thailand: SLAM AMR ฿1.5–3.5M per unit; fleet software ฿0.8–1.5M; a 6-AMR 3PL project cost ฿18.5M with a 31-month payback ([Youshouldautomatethat](https://youshouldautomatethat.tech/en/blog/warehouse-robot-thailand-2026/)). Vietnam: software is ~12% of automation revenue ([Ken Research](https://www.kenresearch.com/vietnam-warehouse-automation-market)). Chinese AMRs priced 40–60% below Western ones; WMS/ERP integration adds 20–40% to project cost ([ASEAN Machine](https://www.aseanmachine.com/en/news/agv-amr-warehouse-robots-asean)). Singapore IMDA co-funds up to 50% of AMR fleet-orchestration software ([Mordor](https://www.mordorintelligence.com/industry-reports/south-east-asia-warehouse-automation-market)) [Fact/Est, M] | **Low as software. Medium as project-risk reduction bundled into acceptance, or subsidised** |
| AV / defense | Simulation and V&V platforms | Applied Intuition ~$474M 2025 revenue ([Yahoo/Bloomberg](https://finance.yahoo.com/technology/ai/articles/applied-intuition-talks-raise-1-173653699.html)); seven-figure Parallel Domain contracts | High, but already served |
| Academia | Nothing | Free EDU tiers | ~Zero |
| Certifiers and insurers (as channels) | Testing labs, certification | Chinese humanoid policies at ~RMB 5,000/robot/yr; insurers use "sim + real hybrid pricing" ([Jiemian](https://www.jiemian.com/article/13735539.html)) [Fact, M] | Channel and co-seller rather than buyer |

### Market size: hundreds of millions, with analysts 3x to 92x apart

| Market | Estimate (range) | Method / scope | Disagreement |
|---|---|---|---|
| Robotics simulation software | **$598M (2025, QY Research) to $1.94B (2025, TBRC incl. services)**. ABI: $584M (2023) → $1.39B (2030), implying ~$0.75B in 2025 (calc) | QY: secondary research plus expert interviews, industrial definition ([QY](https://www.qyresearch.com/reports/6128976/robotic-simulation-software)). TBRC includes services ([R&M](https://www.researchandmarkets.com/reports/6241507/robot-simulation-software-global-market-report)). ABI: design/dev, virtual commissioning, OLP, digital twins ([ABI](https://www.abiresearch.com/press/rapid-prototyping-training-and-product-testing-drive-a-us14-billion-robotics-simulation-software-market-by-2030)) [>12mo] | 3.2x; 11.5x counting 360iResearch's $6.88B outlier ([GII](https://www.giiresearch.com/report/ires1943435-robotics-simulation-market-by-simulation-type.html)) [Est, M] |
| Synthetic data (all modalities) | $528M (2026, Grand View) to $1.02B (2026, 360iResearch) | Tabular data dominates (~34%) ([GVR](https://www.grandviewresearch.com/industry-analysis/synthetic-data-generation-market-report); [R&M](https://www.researchandmarkets.com/report/synthetic-data-generation); [NextMSC](https://www.nextmsc.com/report/synthetic-data-generation-market-ic6254)) | 1.9x; robotics is a minority slice [Est, M] |
| AV simulation | $1.05B–2.45B (2025) | Emergen uses units × ASP, reconciled top-down ([Emergen](https://www.emergenresearch.com/industry-report/autonomous-driving-simulator-market)); GMI gives Applied >14.8% share ([GMI](https://www.gminsights.com/industry-analysis/autonomous-vehicle-simulation-solutions-market)) | 2.3x [Est, M] |
| Digital twin (total) | $21.1B (2025, MnM) to $35.2B (2026, GVR). Manufacturing slice ~$4–11B (calc) | Mostly IoT, platform and hardware ([MnM](https://www.marketsandmarkets.com/Market-Reports/digital-twin-market-225269522.html); [GMI](https://www.gminsights.com/industry-analysis/digital-twin-market)) | ~1.5x; not a usable TAM [Est, M] |
| "Physical AI" | $0.89B (MnM) to $81.6B (GVR), both 2025 | MnM counts on-robot AI; GVR counts whole machines ([MnM](https://www.marketsandmarkets.com/Market-Reports/physical-ai-market-240269196.html); [GVR](https://www.grandviewresearch.com/industry-analysis/physical-ai-market-report)) | **92x**; narrative only [Est, M] |
| Bottom-up: physical-AI sim compute plus tooling (excl. AV and classic OLP) | **$89M–$868M/yr, central ~$300–500M** | ~20 frontier labs × 100–1,000 reserved H100s on sim; ~150 startups × 8–64 GPUs; ~1,000 robotics firms × $20k–250k (assumptions) | [Est, L, calc] |

**Where analysts disagree, and why.** The gaps come from scope (with or without services), from treating "digital twin" and "physical AI" as hardware buckets, and from robotics being a small slice of synthetic data. I use **~$0.5–1B** as the central 2025–26 figure for robotics simulation software plus services, excluding AV [Opinion, M].

**My estimate for the eval and readiness slice** [Est, L, calc; no analyst sizes it]. Two inputs:

- If evaluation takes 10–20% of the bottom-up physical-AI sim spend, today's third-party eval pool is about **$10–170M**.
- AMR acceptance and re-validation spend is currently hidden inside SEA's ~$0.81B warehouse automation market ([Mordor](https://www.mordorintelligence.com/industry-reports/south-east-asia-warehouse-automation-market)) and global equivalents.

This is a market to create, not one to take share in. The growth case rests on the EU Machinery Regulation, insurers, and the scale-up of humanoid and AMR fleets.

PitchBook counts **$50.4B of robotics and physical-AI VC through Q3 2026** ([PitchBook](https://pitchbook.com/news/reports/q3-2026-robotics-physical-ai-report-welcome-to-wall-e-street)) [Fact, M]. That funds the buyers. It is not spend on sim.

---

## 5. Approaches

### Sim trains bodies; real data trains skills; sim and world models increasingly grade both

| Approach | What works today | What is hype | Where it fails | Verdict [Opinion, M] |
|---|---|---|---|---|
| 1. Pure-sim RL + domain randomization | Humanoid and quadruped locomotion and whole-body control, zero-shot: Figure S0, Agility motor cortex, BD Atlas fridge lift, Unitree RL gyms ([unitree_rl_gym](https://github.com/unitreerobotics/unitree_rl_gym)), GR00T-WBC ([NVIDIA](https://developer.nvidia.com/blog/building-generalist-humanoid-capabilities-with-nvidia-isaac-gr00t-n1-6-using-a-sim-to-real-workflow/)) | "Sim will solve manipulation" | Soft and deformable contact; long-tail real events (PI's stuck-together cardboard example); BD still says hardware testing is how they improve ([BD](https://bostondynamics.com/blog/training-a-humanoid-robot-for-hard-work/)) | **Production** for bodies |
| 2. Sim + real fine-tuning / co-training | NVIDIA/UT Austin recipe: +38% average real-world gain ([arXiv 2503.24361](https://arxiv.org/html/2503.24361v2)) [>12mo]; Tedrake lab planar pushing 2/20 → 14/20 with 10 real demos ([arXiv 2503.22634](https://arxiv.org/abs/2503.22634)) [>12mo]; Skild pretrains on sim + video, post-trains on real ([Skild](https://www.skild.ai/blogs/reindustrial-revolution)) | "Sim replaces teleop" | Gains level off and vanish once real data is plentiful; physics gap matters more than visuals for contact tasks | **Works when real data is scarce**, i.e. at site bring-up |
| 3. Real-to-sim digital twins | R2R2R: 1 human demo ≈ 150 teleop demos at scale ([arXiv 2505.09601](https://doi.org/10.48550/arxiv.2505.09601)) [>12mo]; SplatSim 86% zero-shot vs 97.5% for real-trained ([ICRA 2025](https://doi.org/10.1109/icra55743.2025.11128339)) [>12mo]; Agility drops customer CAD/BIM into Isaac Sim to test aisle widths and shoves ([NVIDIA case](https://www.nvidia.com/en-us/case-studies/agility-robotics-digit-humanoid-robot/)); KION/Dematic facility twins ([KION](https://www.kiongroup.com/en/Press/Press-Releases/Press-Releases-Detail.html?id=2954666)) [>12mo] | "Scan your factory, get a trained robot" | Deformables; per-site build and calibration labour; no facility-scale time data | **Works for rigid tasks and planning; labour-bound** |
| 4. Generative world models as simulators | GR00T-Dreams produced GR00T N1.5's training data in 36 h vs ~3 months ([NVIDIA](https://nvidianews.nvidia.com/news/nvidia-powers-humanoid-robot-industry-with-cloud-to-robot-computing-platforms-for-physical-ai)) [>12mo]; DreamGen raised novel-task success from 11.2% to 43.2% ([CoRL 2025](https://raw.githubusercontent.com/mlresearch/v305/main/assets/jang25a/jang25a.pdf)) [>12mo]; 1XWM used as a policy ([1X](https://www.1x.tech/discover/world-model-self-learning)) | "Simulators are dead" | Optimistic on success; weak 3D grounding; unseen objects; minutes-long consistency; minutes of GPU per clip ([MiraBench](https://arxiv.org/html/2605.29360)) | **Promising for augmentation and ranking; not for contact physics** |
| 5. Imitation learning + sim augmentation | GR00T-Mimic: 780K trajectories in 11 h; +40% with real data ([NVIDIA](https://developer.nvidia.com/blog/building-a-synthetic-motion-generation-pipeline-for-humanoid-robot-learning/)) [>12mo]; InternData-A1 claims synthetic-only pretraining matches the π dataset ([arXiv 2511.16651](https://arxiv.org/abs/2511.16651)) [>12mo] | "Exponential data from a handful of demos" | Only as good as seed demos and sim fidelity; mostly lab and vendor numbers; no independent replication of the +40% claim | **Useful; unproven in production** |
| 6. Sim as eval / benchmark harness | Gemini Robotics 1.5 ran >90% of eval episodes in MuJoCo with "strong rank consistency" ([arXiv 2510.03342](https://arxiv.org/html/2510.03342v3)) [>12mo]; SIMPLER average Pearson 0.92 (2024); PolaRiS r = 0.98; Veo 0.86 | "Sim replaces real-world sign-off" | Absolute success miscalibrated; correlation **decays with new policy families** (SIMPLER ~0.40 on 2026 VLAs, [arXiv 2606.10366](https://arxiv.org/html/2606.10366v1)); every lab still signs off with real A/B tests | **Works as a filter. This is the wedge** |

What is hype, in one sentence: anything claiming sim replaces real data for manipulation training, or replaces real sign-off for deployment. What is under-hyped: sim as a pre-screen that cuts real trials by an order of magnitude, plus the infrastructure that keeps proving the pre-screen is still valid [Opinion, M–H].

The correlation literature supports a specific product shape. **Correlation is not a fixed property of a simulator. It depends on policy family, task and generalisation axis, and it decays as policies change.** That argues for continuous re-measurement with a small budget of paired real rollouts, not a static benchmark [Opinion, M]. The lab-to-site gap is larger still: Dyna's ~100% in-house vs 46%/87% at customer sites ([Dyna-2](https://www.dyna.co/dyna-2)) is the correlation buyers actually care about, and no sim benchmark measures it today [Fact, H; Opinion, M].

For AMRs specifically, multi-robot traffic rules that pass in simulation but fail at real merge points are a recurring go-live blocker ([Dagmont](https://dagmont.com/resources/amr-deployment-from-commissioning-to-customer-acceptance/)) [Fact, M]. That shows the same calibration problem in fleet simulation. No published data compares AMR fleet-sim throughput predictions with actual post-go-live results [Fact, gap].

---

## 6. ArXiv and research papers

### 29 papers in six themes; the frontier moved from "transfer" to "evaluate"

All arXiv IDs below are from the verified paper list. Citation counts are from OpenAlex as of Dec 8, 2026. Where a venue is marked "(per common citation)", it was not re-verified. Most papers are older than 12 months; the cut-off is flagged per row. The "why it matters commercially" column is my analysis [Opinion, M].

**(a) Sim-to-real transfer**

| Paper | Authors | Venue / ID | Contribution | Why it matters commercially |
|---|---|---|---|---|
| Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World | Tobin, Fong, et al. | IROS 2017; [arXiv:1703.06907](https://arxiv.org/abs/1703.06907) [>12mo] | Randomized rendering lets vision models transfer with no real images | The default recipe inside every commercial sim stack |
| Solving Rubik's Cube with a Robot Hand | OpenAI, Akkaya, Andrychowicz, et al. | Tech report 2019; [arXiv:1910.07113](https://arxiv.org/abs/1910.07113) [>12mo] | Automatic domain randomization; sim-only dexterous policy runs on a real hand | Investors still cite it as proof that sim-only can work |
| Learning Quadrupedal Locomotion over Challenging Terrain | Lee, Hwangbo, et al. | Science Robotics 2020; [arXiv:2010.11251](https://arxiv.org/abs/2010.11251) [>12mo] | Teacher-student sim RL deployed zero-shot on ANYmal | The template for the legged-robot industry |
| ASAP: Aligning Simulation and Real-World Physics for Learning Agile Humanoid Whole-Body Skills | He, Gao, et al. | RSS 2025; [arXiv:2502.01143](https://arxiv.org/abs/2502.01143) [>12mo] | Residual "delta action" model learned from real rollouts closes the dynamics gap | A reusable calibration layer, and evidence that calibration is a product |
| Sim-and-Real Co-Training: A Simple Recipe for Vision-Based Robotic Manipulation | Maddukuri, Jiang, et al. | arXiv 2025 (venue not verified); [arXiv:2503.24361](https://arxiv.org/abs/2503.24361) [>12mo] | Sim demos plus small real data reliably improve real manipulation | Supports sim data as a complement to teleop, not a substitute |

**(b) World models and generative simulation**

| Paper | Authors | Venue / ID | Contribution | Why it matters commercially |
|---|---|---|---|---|
| Learning Interactive Real-World Simulators (UniSim) | Yang, Du, et al. | ICLR 2024 (per common citation); [arXiv:2310.06114](https://arxiv.org/abs/2310.06114) [>12mo] | Action-conditioned video model as an interactive simulator | Intellectual origin of "world model as simulator" |
| Cosmos World Foundation Model Platform for Physical AI | NVIDIA: Agarwal, Ali, et al. | Tech report 2025; [arXiv:2501.03575](https://arxiv.org/abs/2501.03575) [>12mo] | Open video world foundation models, tokenizers, data pipeline | NVIDIA's open-weight bid to own the world-model layer (1,270 citations) |
| V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning | Assran, Bardes, et al. (Meta) | 2025; [arXiv:2506.09985](https://arxiv.org/abs/2506.09985) [>12mo] | Latent world model; 65–80% zero-shot pick-and-place | A rival paradigm that is cheaper to serve for planning and eval |
| DreamGen: Unlocking Generalization in Robot Learning through Video World Models | Jang, Ye, et al. (NVIDIA) | CoRL 2025; [arXiv:2505.12705](https://arxiv.org/abs/2505.12705) [>12mo] | "Neural trajectories" teach new behaviours and environments | Shifts data-generation value from physics engines to world models |

**(c) Simulation frameworks and benchmarks**

| Paper | Authors | Venue / ID | Contribution | Why it matters commercially |
|---|---|---|---|---|
| MuJoCo: A physics engine for model-based control | Todorov, Erez, Tassa | IROS 2012; [doi:10.1109/IROS.2012.6386109](https://doi.org/10.1109/IROS.2012.6386109) [>12mo] | Contact-rich physics for control | Free core of Google DeepMind and now Newton (9,329 citations) |
| Isaac Gym: High Performance GPU-Based Physics Simulation for Robot Learning | Makoviychuk, Wawrzyniak, et al. | NeurIPS 2021 D&B (per common citation); [arXiv:2108.10470](https://arxiv.org/abs/2108.10470) [>12mo] | Physics and learning both on GPU | Started the GPU-parallel era that NVIDIA monetizes |
| Isaac Lab: A GPU-Accelerated Simulation Framework for Multi-Modal Robot Learning | NVIDIA: Mittal, Roth, et al. | Tech report Nov 2025; [arXiv:2511.04831](https://arxiv.org/abs/2511.04831) [>12mo, just] | Successor to Isaac Gym with sensors, actuators, data pipelines | De facto industrial stack; its API is being copied (mjlab) |
| MuJoCo Playground | Zakka, Tabanpour, et al. | RSS 2025; [arXiv:2502.08844](https://arxiv.org/abs/2502.08844) [>12mo] | `pip install` sim-to-real in minutes | Lowers the barrier for teams avoiding NVIDIA lock-in |

**(d) Synthetic data for robot learning**

| Paper | Authors | Venue / ID | Contribution | Why it matters commercially |
|---|---|---|---|---|
| MimicGen: A Data Generation System for Scalable Robot Learning using Human Demonstrations | Mandlekar, Nasiriany, et al. | CoRL 2023 (per common citation); [arXiv:2310.17596](https://arxiv.org/abs/2310.17596) [>12mo] | A few demos become thousands in sim | Core of GR00T-Mimic and every demo-augmentation startup |
| DexMimicGen: Automated Data Generation for Bimanual Dexterous Manipulation via Imitation Learning | Jiang, Xie, et al. | ICRA 2025; [arXiv:2410.24185](https://arxiv.org/abs/2410.24185) [>12mo] | Extends MimicGen to bimanual dexterous humanoids | Targets the most expensive teleop data |
| GR00T N1: An Open Foundation Model for Generalist Humanoid Robots | NVIDIA: Bjorck, Castañeda, et al. | Tech report 2025; [arXiv:2503.14734](https://arxiv.org/abs/2503.14734) [>12mo] | VLA trained on a real + video + sim + neural "data pyramid" | Flagship proof that synthetic data is a production input (2,248 citations) |
| GraspVLA: a Grasping Foundation Model Pre-trained on Billion-scale Synthetic Action Data | Deng, Yan, et al. (Galbot/PKU) | 2025; [arXiv:2505.03233](https://arxiv.org/abs/2505.03233) [>12mo] | Sim-only grasp pretraining transfers zero-shot | Chinese-ecosystem evidence that sim pretraining can ship |
| InternData-A1: Pioneering High-Fidelity Synthetic Data for Pre-training Generalist Policy | Tian, Yang, et al. (Shanghai AI Lab) | Nov 2025; [arXiv:2511.16651](https://arxiv.org/abs/2511.16651) [>12mo, just] | Claims synthetic-only pretraining matches the π dataset | Strongest public case for sim substituting real pretraining data; needs independent replication |

**(e) Real-to-sim**

| Paper | Authors | Venue / ID | Contribution | Why it matters commercially |
|---|---|---|---|---|
| Reconciling Reality through Simulation: A Real-to-Sim-to-Real Approach for Robust Manipulation (RialTo) | Torne, Simeonov, et al. | RSS 2024; [arXiv:2403.03949](https://arxiv.org/abs/2403.03949) [>12mo] | Scan → twin → RL fine-tune → deploy | Founding recipe for a "twin per deployment site" |
| SplatSim: Zero-Shot Sim2Real Transfer of RGB Manipulation Policies Using Gaussian Splatting | Qureshi, Garg, et al. | ICRA 2025; [arXiv:2409.10161](https://arxiv.org/abs/2409.10161) [>12mo] | 3DGS as the in-sim renderer | Closes the visual gap without hand-built assets |
| Real2Render2Real: Scaling Robot Data Without Dynamics Simulation or Robot Hardware | Yu, Fu, et al. | 2025; [arXiv:2505.09601](https://arxiv.org/abs/2505.09601) [>12mo] | Phone scan plus one human video yields training data | Low-capex data wedge; also a real-to-sim eval building block |

**(f) Evaluating robot policies in simulation and world models**

| Paper | Authors | Venue / ID | Contribution | Why it matters commercially |
|---|---|---|---|---|
| Evaluating Real-World Robot Manipulation Policies in Simulation (SIMPLER) | Li, Hsu, et al. | CoRL 2024 (per common citation); [arXiv:2405.05941](https://arxiv.org/abs/2405.05941) [>12mo] | Real-matched sim rankings (Pearson 0.92) | Created the "eval in sim" category; its 2026 decay is our thesis |
| AutoEval: Autonomous Evaluation of Generalist Robot Manipulation Policies in the Real World | Zhou, Atreya, et al. | 2025; [arXiv:2503.24278](https://arxiv.org/abs/2503.24278) [>12mo] | 24/7 real eval cells, 99% less human time | The real-world cost baseline sim must beat; template for our paired-rollout cells |
| RoboArena: Distributed Real-World Evaluation of Generalist Robot Policies | Atreya, Pertsch, et al. | 2025; [arXiv:2506.18123](https://arxiv.org/abs/2506.18123) [>12mo] | Double-blind pairwise real evals across 7 institutions | Demand signal for neutral benchmarking ("LMArena for robots") |
| WorldGym: World Model as An Environment for Policy Evaluation | Quevedo, Sharma, et al. | ICLR 2026; [arXiv:2506.00613](https://arxiv.org/abs/2506.00613) | Pearson 0.78; mean success within ~3.3 pts | World model as a drop-in eval environment |
| Evaluating Gemini Robotics Policies in a Veo World Simulator | Gemini Robotics Team, Choromanski, et al. | Dec 11, 2025; [arXiv:2512.10675](https://arxiv.org/abs/2512.10675) | Production checkpoint ranking and safety red-teaming, 1,600+ real evals | A frontier lab legitimizing world-model eval |
| PolaRiS: Scalable Real-to-Sim Evaluations for Generalist Robot Policies | Jain, Zhang, et al. | RSS 2026; [arXiv:2512.16881](https://arxiv.org/abs/2512.16881) | Phone-video twins; r = 0.98 ranking, worst case 0.81 | Per-customer real-to-sim eval at under an hour per scene |
| Interactive World Simulator for Robot Policy Training and Evaluation | Wang, Syed, et al. | RSS 2026; [arXiv:2603.08546](https://arxiv.org/abs/2603.08546) | Stable >10 min at 15 FPS on one RTX 4090 | Local, cheap world-model eval |
| RoboWorld: Fast and Reliable Neural Simulators for Generalist Robot Policy Evaluation | Jeon, Ye, et al. | Jul 2026; [arXiv:2607.01060](https://arxiv.org/abs/2607.01060) | Pearson 0.989 vs the RoboArena leaderboard for ~100 H100-hours | Sets the cost-per-audit benchmark; self-reported, no replication |
| Scalable Policy Evaluation with Video World Models | Tseng, Gu, et al. | Nov 2025; [arXiv:2511.11520](https://arxiv.org/abs/2511.11520) [>12mo, just] | Action conditioning on pretrained video generators | Reuses internet video models as evaluators |

**Two more 2026 papers referenced in this report** (author lists not captured in the research notes; verify before citing): *A Practical Recipe Towards Improving Sim-and-Real Correlation for VLA Evaluation* ([arXiv 2606.10366](https://arxiv.org/html/2606.10366v1)), which documents SIMPLER's drop to Pearson ~0.40 on five modern VLAs; and GPUSimBench ([arXiv 2607.13059](https://arxiv.org/abs/2607.13059)), the independent simulator speed benchmark. Neither Newton nor Genesis has an arXiv paper, and Genie 3 and the 1X World Model exist only as blog posts or tech-report PDFs.

---

## 7. Key opinion leaders

### Four camps disagree about training but converge on one thing: sim for evaluation

The field splits into four camps:

1. **Simulation as the scaling path** (NVIDIA, a16z, legged-robot researchers)
2. **Real data is irreplaceable** (Physical Intelligence, Goldberg, Brooks)
3. **World models replace physics engines** (Jim Fan, 1X, World Labs, Google DeepMind/Waymo), with LeCun as the in-camp contrarian
4. **No golden path** (Pathak, Agility, most VCs)

The important convergence: **even the real-data camp endorses synthetic environments for evaluation.** That makes evaluation the least contested entry point [Opinion, M–H]. X/Twitter handles were mostly not verified in-session; only @xiao_ted appeared in a fetched source.

| Name | Affiliation (Dec 2026) | Argument | Where they post |
|---|---|---|---|
| Rev Lebaredian | VP, Omniverse & Simulation, NVIDIA | Simulation converts compute into data; "compute is the new data" ([GTC 2026](https://www.nvidia.com/en-us/on-demand/session/gtc26-s81598/)) | GTC, LinkedIn, NVIDIA blog |
| Oliver Hsu | a16z | Sim is the "infrastructure layer" with outsized leverage ([a16z](https://a16z.com/frontier-systems-for-the-physical-world/)) | a16z essays |
| Marco Hutter | ETH Zurich; RAI Institute; ANYbotics | Sim-to-real RL is default for legs; careful system ID beats blind randomization ([CROS2026](https://www.youtube.com/watch?v=AeqU1-8xLI8)) | Talks (IEEE RAS, GTC) |
| Sergey Levine | Physical Intelligence; UC Berkeley | Sim, video and grippers are "sporks"; "real data is indispensable" ([Substack](https://sergeylevine.substack.com/p/sporks-of-agi)) [>12mo] | Substack, podcasts |
| Chelsea Finn | Physical Intelligence; Stanford | No substitute for robot experience; most positive on sim for evaluation ([YC podcast](https://exa.ai/library/podcast/704cv1ktbwq/episode/b0r50q1xvjg)) | Podcasts |
| Karol Hausman | CEO, Physical Intelligence | Locomotion transfers, manipulation doesn't; deployment data becomes near-free; per a host paraphrase, sim's near-term job is evaluation ([Icons](https://svicons.com/p/karol-hausman-physical-intelligence)) | Podcasts |
| **Ken Goldberg (contrarian)** | UC Berkeley; Ambi Robotics; Jacobi | "100,000-year data gap"; sim unreliable for manipulation ([Science Robotics](https://www.science.org/doi/10.1126/scirobotics.aea7390)) [>12mo]. Now uses agentic programs rehearsed in Isaac sim on 30% of Ambi's US fleet ([Berkeley News](https://news.berkeley.edu/2026/11/09/recent-advances-in-ai-are-creating-a-paradigm-shift-for-robotics/)) | Science Robotics, talks |
| **Rodney Brooks (contrarian)** | CTO, Robust.AI | Humanoids learn from the wrong data; "deployable dexterity will remain pathetic" past 2036 ([Scorecard](https://rodneybrooks.com/predictions-scorecard-2026-january-01/)) | rodneybrooks.com (annual Jan 1 scorecard) |
| Lerrel Pinto | Meta Superintelligence Labs; NYU | Teleop data is hitting a wall; learn from humans and touch ([Columbia talk](https://cail.columbia.edu/events/2026-02-06-lerrel-pinto)) | LinkedIn, talks |
| Shuran Song | Stanford | Data problem is an interface problem; sim's issue is per-task setup cost ([write-up](https://jameskle.com/writes/frontiers-of-embodied-ai)) | Lectures |
| Jim Fan | NVIDIA GEAR | World models are "simulation 2.0"; DreamDojo for RL and eval ([LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7430663640707649536)) | LinkedIn, X (unverified), Sequoia talks |
| Yuke Zhu | UT Austin; NVIDIA GEAR | Data pyramid; sim is "infinite in principle, hard to scale in practice" ([slides](https://ut-austin-rpl.github.io/talks/building_generalist_humanoid_robots.pdf)) | ICRA talks |
| Bernt Børnich | CEO, 1X | World model lets NEO learn from its own video; intelligence scales with deployed robots ([Business Insider](https://www.businessinsider.com/1x-humanoid-robot-training-humans-world-models-optimus-rival-2026-1)) | 1X blog |
| Fei-Fei Li | EVP & Chief Scientist, AMD (after AMD's World Labs acquisition, per [AMD](https://ir.amd.com/news-events/press-releases/detail/1306/amd-completes-acquisition-of-world-labs)) [Fact, M] | World models key to synthetic data; World Labs claims simulated eval preserves rankings ([World Labs](https://worldlabs.ai/blog/real-to-sim-to-real)) | Podcasts |
| **Yann LeCun (contrarian)** | AMI Labs; NYU | Video "world simulators" are the wrong world model; JEPA instead (see Section 3) | LinkedIn |
| Carolina Parada | Head of Robotics, Google DeepMind | Teleop strongest; world models and MuJoCo used to evaluate many scenarios ([Turn the Lens](https://castro.fm/episode/zBqehA)) | Podcasts |
| Vincent Vanhoucke | Waymo | AV is the reference case: testing at scale is cheaper on GPUs ([TITV](https://exa.ai/library/podcast/gx8kn76j3y2/episode/mhwc7lgwykl)) | Medium essays |
| Deepak Pathak | CEO, Skild AI | No golden path; judge data by scale, diversity and closeness to the robot ([keynote](https://ceointerviews.ai/interview/3445981/)) | Talks |
| Pras Velagapudi / Peggy Johnson | CTO / CEO, Agility | Sim for low-level control; skills need "multiple nines" from test cells and fleet data ([Tech Briefs](https://www.techbriefs.com/component/content/article/55435-from-simulation-to-shop-floor-bridging-the-sim-to-real-gap-for-humanoid-robots)) | Trade press, A3 |
| Russ Tedrake | CEO, Walden Robotics; MIT | Statistical rigor; blind A/B tests; sim for both benchmarking and data ([TRI STEP](https://medium.com/toyotaresearch/statistical-thinking-for-robot-policy-evaluation-from-rigorous-a-b-testing-to-effective-0ae886fbd68d)) | LinkedIn, Walden blog |
| **Ted Xiao** | Prometheus (ex-Google DeepMind) | Loudest voice for "scalable evaluation is the bottleneck"; verification is the ceiling for post-training ([Humanoid Hub](https://thehumanoidhub.com/articles/ted-xiao-post-agi-verification)) | X @xiao_ted, keynotes |
| Chris Paxton | Substack "It Can Think" (employer not confirmed) | Tabletop benchmarks are saturating; hard to get a good signal ([Paxton](https://itcanthink.substack.com/p/robotics-evaluation-is-changing-fast)) | Substack |
| Tanay Jaipuria | Wing VC | Sim shouldn't be viewed as a substitute; eval and augmentation work today ([Wing](https://www.wing.vc/content/the-simulation-stack-in-robotics)) | Wing blog |
| Angular Ventures | — | "Simulation works until it doesn't"; moat is a sim-to-real-to-sim flywheel ([Angular](https://newsletter.angularventures.com/p/after-inference)) | Newsletter |

For an AMR and industrial founder, the most relevant voices are **Goldberg** (fleet update rehearsed in sim), **Agility** (customer conditions recreated "in simulation and physically onsite", [Agility](https://www.agilityrobotics.com/content/agilitys-humanoid-deployment-process)), **Hutter** (inspection routes learned in digital twins) and **Lebaredian** (commissioning fleets in simulation). Dedicated AMR leaders, such as those at Locus or Symbotic, were not found with 2026 statements [Fact, gap].

---

## 8. Key players

### Companies (funding, size, customers, latest news)

| Company | Category | Latest funding / financials | Headcount | Notable customers | Recent news |
|---|---|---|---|---|---|
| NVIDIA | Platform | Public; Q3 FY27 revenue $115.8B; Edge Computing $8.2B ([NVIDIA](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/)) | n/a | See Section 2 | Isaac Lab 3.0 GA (Oct 2026); Isaac Lab-Arena v0.4 at CoRL (Nov 2026) ([NVIDIA](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/)) |
| Applied Intuition | AV sim → physical AI | $15B (Jun 2025) [>12mo]; talks at ~$30B (Nov 2026) | Not found | 18 of top 20 OEMs (Sacra est.), Isuzu, Komatsu, US DoD CDAO | Dana launched Jul 2026 |
| Lightwheel | Sim / data / eval | CNY 1B (Mar 2026); Ant Group-led (May 2026); CNY 1B strategic (Jun 2026) ([Dealroom](https://dealroom.co/news/135539-lightwheel-raises-1-billion-yuan-strategic-round-for-physical-ai-infrast/)). Valuation **~$2B (M)**: one source's "$20B" is internally inconsistent with its own CNY 14–15B and is likely a typo ([DClaw](https://dclawai.com/en/reports/lightwheel-physics-ai-2026/); [RobotScope](https://robotscope.net/companies/lightwheel-intelligence/)). VC Maps lists a "$296M Series A" ([VC Maps](https://vcmaps.com/maps/humanoid-robotics)), a conflicting label. **A reported $145M Sequoia-led Series B is [Unverified] and contradicted by all other sources** ([RoboticsIntl](https://www.roboticsintl.com/article/lightwheel-closes-145m-series-b-for-robotics-simulation-platform)) | **Conflict: 31 insured staff (2025 registry, parent entity) vs 201–500 (platform listing)** ([DClaw](https://dclawai.com/en/reports/lightwheel-physics-ai-2026/)) | NVIDIA, Google DeepMind, Figure, 1X, Samsung, Qwen (partly aggregator-sourced) | RoboChallenge Table30 v2 sim counterpart with NVIDIA (Aug 2026) ([RoboChallenge](https://robochallenge.ai/news)) |
| Skild AI | Robot foundation model (sim-heavy) | ~$1.4B Series C at >$14B (Jan 2026) ([Business Wire](https://www.businesswire.com/news/home/20260114335623/en/Skild-AI-Raises-%241.4B-Now-Valued-Over-%2414B)) | Not found | ABB, UR, Foxconn | STEEL solver on Newton (CoRL 2026) |
| Physical Intelligence | Robot foundation model | ~$1B at ~$11.5B (2026); talks at ~$20B ([Yahoo/Bloomberg](https://finance.yahoo.com/technology/ai/articles/physical-intelligence-talks-raise-1b-202852726.html)) [Fact, M] | Not found | Pre-revenue | Real-world-first RL |
| Genesis AI | Robot FM + in-house sim | $500M Series A at $3.5B (Nov 2026) ([Intelligent CIO](https://www.intelligentcio.com/north-america/2026/11/18/genesis-ai-raises-us500m-at-us3-5b-valuation-to-scale-general-purpose-robots/)) | ~60 (May 2026) | LG CNS partnership | CEO: evaluation is the iteration bottleneck ([TechCrunch](https://techcrunch.com/2026/05/06/khosla-backed-robotics-startup-genesis-ai-has-gone-full-stack-demo-shows/)) |
| FieldAI | Robot FM | $700M at $10B (term sheet, Oct 2026) ([Business Insider](https://www.businessinsider.com/robotics-startup-fieldai-raises-at-10b-valuation-in-new-round-2026-10)) | Not found | — | Uses Newton/Isaac to validate policies |
| Walden Robotics | Manufacturing robots | $300M at $1.1B (Jul 2026) ([Walden](https://www.waldenrobotics.com/news/walden-robotics-launches-from-stealth)) | Not found | Toyota North America plant | TRI spin-out led by Tedrake |
| World Labs | World model | $1B (Feb 2026), ~$5–5.4B reported ([Forbes](https://www.forbes.com/sites/josipamajic/2026/06/30/world-model-startups-raise-3-billion-vcs-bet-beyond-llms/)); AMD acquisition closed Nov 16, 2026 ([AMD](https://ir.amd.com/news-events/press-releases/detail/1306/amd-completes-acquisition-of-world-labs)) [Fact, M] | Not found | Lightwheel; NVIDIA validation | R2S2R engine (Jul 2026) |
| Decart / Odyssey / Runway / General Intuition / AMI Labs | World models | $300M at $4B ([NeoLabs](https://neolabs.gtmascode.dev/funding/)); $310M at $1.45B ([Odyssey](https://odyssey.systems/our-series-b)); $315M Series E ([Exa](https://exa.ai/library/organization/wyvnn2xvnkp/financials)); $320M at $2.3B then $220M at $6.2B ([TechCrunch](https://techcrunch.com/2026/06/25/general-intuitions-2-3b-bet-that-video-games-can-train-ai-agents-for-the-real-world/)); $1.03B seed at $3.5B | Not found | Toyota Ventures (Decart); NVIDIA and Berkshire Grey (Runway partners) | Oasis 3 API for policy eval (Jun 2026) |
| Moonlake AI | World-model eval | $28M seed (Oct 2025) [>12mo] | ~25 [Est] | Electronics and logistics case studies | Robotics Intelligence Index |
| Antioch | Sim verifier | $32M Series A; $40.5M total (Sep 2026) ([Antioch](https://antioch.com/blog/series-a)) | Not found | Large multinationals (unnamed) | Continuous eval positioning |
| Bifrost | Synthetic data + eval | $8M Series A (Oct 2024) [>12mo]; $9.7–13.7M total (conflict) | ~30–39 [Est] | USAF, NASA, Anduril, Honda | Manifold early access (Aug 2026); DexBench added (Nov 2026) |
| Parallel Domain | Synthetic data / reconstruction | $30M Series B (Nov 2022) [>12mo] | ~52 [Est] | Toyota, Woven, Zenseact | PD Forma (Nov 2026) |
| Duality AI | Digital twin sim | $12M Series A (Dec 2021) [>12mo] | 17–33 [Est, conflicting] | P&G, Honeywell, US Army | Falcon 6.4 with MuJoCo co-sim (Nov 2026) |
| Foretellix | AV V&V | $135M raised; 18% layoff (Jan 2026) | ~130 implied (calc from layoff) [Est, L] | Volvo, Daimler, Woven, Torc | Halos SAFE alignment (Oct 2026) |
| Scale AI / Encord | Physical-AI data | Meta 49% at ~$29B [>12mo]; Encord $60M Series C (Feb 2026) ([Encord](https://encord.com/blog/encord-announces-60-million-series-c/)) | Not found | PI, Generalist, UR; Woven, Skydio | Scale: 150k+ hours delivered in 2025 ([Scale](https://scale.com/blog/scales-next-era-building-for-2026)) |
| Eval seeds: Robocurve, SafeWorld, Positronic, Physicl, Midcentury | Eval / safety / data | $10M; $12.2M; $2M; $10M; $15M (all 2026) | 3; n/f; ~7; n/f; n/f | SafeWorld: ~6 customers, two-thirds public companies | The 2026 seed wave is in evaluation |
| Siemens / Dassault | Industrial twins | DI software €7.2B (FY26); Dassault Industrial Innovation €753M (Q3 2026) ([Dassault](https://investor.3ds.com/news-releases/news-release-details/dassault-systemes-strong-q3-performance-improved-fy26-objectives/)) | n/a | Foxconn, HD Hyundai, KION, PepsiCo; VW/Audi | Digital Twin Composer; DELMIA physical AI demos |

### Open-source projects and labs

| Project / lab | Role | Status / note |
|---|---|---|
| Newton (Linux Foundation; NVIDIA, Google DeepMind, Disney; Lightwheel and TRI joined) | Physics engine | 1.0 GA Mar 2026 |
| MuJoCo / MJWarp / Playground (Google DeepMind) | Physics | 4.1 Dec 2026 |
| Isaac Lab / Isaac Lab-Arena (NVIDIA, Lightwheel) | Training and eval framework | 3.0 GA; Arena integrated with LeRobot EnvHub ([HF](https://huggingface.co/blog/nvidia/generalist-robotpolicy-eval-isaaclab-arena-lerobot)) |
| Hugging Face LeRobot | Eval tooling (`lerobot-eval`), RoboColosseum docs | Apache 2.0 ([LeRobot](https://huggingface.co/docs/lerobot/main/en/robocolosseum)) |
| Gazebo / Intrinsic Core (Google) | ROS 2 sim and orchestration | Intrinsic joined Google Feb 2026 ([Intrinsic](https://www.intrinsic.ai/blog/posts/intrinsic-joins-google-to-accelerate-physical-ai)) |
| RoboChallenge (Dexmal + Hugging Face) | Real-robot benchmark | Demand ran 25–90% over planned capacity; users 58% China, 22% US, 10% Singapore ([report](https://robochallenge.ai/2025%20RoboChallenge%20Annual%20Report.pdf)) |
| RoboArena / AutoEval (Berkeley, Stanford et al.) | Academic real eval | Live through Dec 2026 ([RoboArena](https://robo-arena.github.io/)) |
| TRI, NVIDIA GEAR, Amazon FAR, RAI Institute, Shanghai AI Lab | Research labs | Amazon FAR showed real2sim2real live at CoRL 2026 ([Machine Dawn](https://machinedawn.ai/signal/pieter-abbeels-team-at-amazon-far-shows-real2sim2real-pipeline-for-c0d7346f-875c-46cc-927e-f0690c2d69da)) |

### Active investors

| Investor | Relevant bets | Stance |
|---|---|---|
| a16z (incl. Speedrun) | SafeWorld | Sim as infrastructure |
| Khosla | Genesis AI, General Intuition, PI, FieldAI | Model owners |
| Eclipse | Genesis AI | Vertical integration ([Eclipse](https://eclipse.capital/blog/general-purpose-robotics-is-a-systems-problem)) |
| Lux | PI, Applied Intuition, Runway | Own the real-data bottleneck ([Lux](https://www.luxcapital.com/news/lux-q2-2025-report)) [>12mo] |
| NVentures | Skild, Moonlake, Genesis, Foretellix | Platform owner investing in its own ecosystem |
| SoftBank; Premji | Skild; Genesis | Mega-rounds |
| Initialized; Shine; 33East; Inovia; Pear VC | Robocurve; SafeWorld; Positronic; Physicl; Parallax Worlds | Eval and data seed wave |
| Angular; Bessemer; Wing; Activant | Thesis-level | Closed-loop or full-stack value |
| Ant Group, Chinese state and regional funds | Lightwheel | Chinese infrastructure capital |
| **SEA:** Temasek, Sea, Granite Asia, Vertex Ventures SEA | AMI Labs, Foretellix C, FieldAI; AMI Labs, World Labs; Neptune Robotics; Acrab | Mostly global labs or local applied robotics, not SEA sim/eval infrastructure ([Tech in Asia](https://www.techinasia.com/visual-story/mapping-southeast-asias-physical-ai-startup-ecosystem)). SEA counts 35 physical-AI startups with $496.5M raised [Fact, M] |

---

## 9. Products we could offer

### Ranking: sell readiness evidence to deployers first, and correlation evidence to labs second

The gaps found in Sections 1–8 point to seven product ideas. They are ranked below on five criteria:

- pain severity (evidence from Sections 4 and 5)
- willingness-to-pay evidence
- competitive density (Section 2)
- founder fit for an operator who deployed AMRs in Southeast Asian factories
- time to revenue

Everything in this section is my opinion unless a source is cited [Opinion, M].

| Rank | Product | Pain | WTP evidence | Competition | Founder fit | Time to revenue |
|---|---|---|---|---|---|---|
| 1 | Fleet change re-validation and acceptance evidence (AMR and mobile robots) | High | Medium | **Low** | **High** | 3–6 months |
| 2 | Sim-to-real correlation audit and release gate (labs) | High | High | High | Medium | 2–4 months |
| 3 | Site acceptance and drift monitoring for learned manipulation | High | Medium | Low–Medium | Medium | 6–9 months |
| 4 | Safety-case and simulation-credibility evidence packager | Medium, rising (2027–28) | Low today | Medium (Halos, TÜV) | Medium | 6–12 months |
| 5 | Scan-to-sim site twins for integrators (service) | Medium | Medium ($80k–200k twin projects) | Medium–High | High | 1–3 months |
| 6 | Independent real-robot eval lab in SEA | Medium | Low (free alternatives) | Medium | Medium | 6+ months, capex |
| 7 | Scenario and asset marketplace | Low | Low ($50–190 assets, free libraries) | High | Low | Fast but small |

**1. Fleet change re-validation and acceptance evidence.**

- **Customer:** AMR integrators, 3PLs and manufacturers running multi-vendor fleets. Start in SEA through the founder's network, then expand to EU sites facing the Machinery Regulation. OEM deployment teams are a secondary buyer.
- **Pain:** "Commissioning is not acceptance." Merge-point deadlocks, charger-queue collapse and firmware or config drift between the pilot unit and the production fleet block go-live, and a change after acceptance may require re-validation ([Dagmont](https://dagmont.com/resources/amr-deployment-from-commissioning-to-customer-acceptance/)). SAT guides say to repeat critical tests after any software, map or station change ([RoboTransports](https://robotransports.com/integration/amr-site-acceptance-testing/)). ANSI/A3 R15.08-3-2026 adds management of change ([physical-ai-safety.com](https://physical-ai-safety.com/blog/iso-25785-1-committee-draft-scope)). Vendor simulators are single-vendor pre-sales tools.
- **MVP scope:**
  - phone or LiDAR scan plus CAD, turned into a site twin (NuRec or PolaRiS-style)
  - import of fleet maps and configs
  - a scenario suite: merges, charger peaks, mixed human traffic, layout change, firmware bump
  - runs in Isaac Sim or Gazebo, with the vendor fleet manager in software-in-the-loop where accessible
  - a versioned acceptance and regression report mapped to ISO 3691-4 and R15.08-3 clauses
  - a scorecard comparing predicted and actual KPIs after go-live
- **Build effort:** 3–4 engineers plus one deployment lead; a paid pilot in 4–6 months.
- **Defensibility:** a cross-site, cross-vendor library of scenarios and outcomes. The paired predicted-vs-actual dataset does not exist publicly. Certifier acceptance and integration into change-control workflows add to it.
- **Fit with a deployment/eval company:** the core of the thesis.
- **Key risks:**
  - Chinese AMR vendors may refuse software-in-the-loop access.
  - SEA software budgets are thin (~12% of automation spend in Vietnam).
  - Integrators may keep absorbing simulation as pre-sales.
  - NVIDIA Halos plus TÜV SÜD/Accenture could productise this ([MarketScale](https://www.marketscale.com/industries/industrial-iot/tv-sd-says-simulated-robot-safety-checks-could-start-production-up-to-30-sooner)).
  - Margins are services-heavy until scanning is automated.

**2. Sim-to-real correlation audit and release gate.**

- **Customer:** eval and MLOps leads at humanoid and VLA labs. The hiring signals come from Maven, genki, Apptronik, Embo and XDOF.
- **Pain:** every lab rebuilds the same harness. Correlation decays with new policy families (SIMPLER ~0.40 in 2026), and real evaluation costs 100+ human hours per model.
- **MVP scope:**
  - the customer's tasks, rebuilt as real-to-sim twins
  - checkpoint sweeps in sim and in a world model
  - a budgeted set of paired real rollouts on our own AutoEval-style cells
  - Pearson, MMRV and confidence intervals, using sequential testing in the spirit of TRI's STEP
  - a CI gate that blocks a release when predicted regressions exceed thresholds
- **Build effort:** 4–6 engineers plus 2 robot cells; 3–4 months.
- **Defensibility:** neutrality, statistical method, and a pooled cross-customer correlation dataset. Lightwheel has promised one but not published it.
- **Fit:** this is the "benchmark" in deployment, benchmark and eval.
- **Key risks:**
  - It is crowded: Lightwheel, Bifrost at $6/GPU-hr, Antioch, Moonlake, Runway, and Isaac Lab-Arena for free.
  - Top labs treat evaluation as core IP.
  - Only a few dozen buyers exist.
  - Tabletop benchmarks are saturating ([Paxton](https://itcanthink.substack.com/p/robotics-evaluation-is-changing-fast)).

**3. Site acceptance and drift monitoring for learned manipulation.**

- **Customer:** companies deploying learned manipulation and humanoids at customer sites.
- **Pain:** Dyna's "deployment is the eval". Lab benchmarks miss a policy that fails once every 200 trials or degrades over a week. Its own labels could not separate a worn gripper from a bad policy ([Dyna](https://www.dyna.co/research/scaling-customer-deployments)).
- **MVP scope:**
  - ingest production episodes
  - VLM-labelled SOP steps
  - pass/fail against the customer's own criteria
  - regression checks after each model push
  - failure replay into a site twin
- **Build effort:** 4–5 engineers; 4–6 months. Needs fleet data access.
- **Defensibility:** the data loop.
- **Fit:** high.
- **Key risks:** few deployers at scale today; overlap with observability vendors; deployers may build this in-house.

**4. Safety-case and simulation-credibility evidence packager.**

- **Customer:** OEMs selling into the EU, including Chinese and SEA exporters, reached through TÜV SÜD, SGS/CertX and UL.
- **Pain:** Machinery Regulation Annex I covers self-evolving ML safety functions and applies from 20 Jan 2027 ([EUR-Lex](https://eur-lex.europa.eu/eli/reg/2023/1230/2026-07-27/eng)). Harmonised standards were still unpublished as of 2 Dec 2026 ([van de Star](https://www.vandestar.com/en/inzichten/normen-robots-ai/)). TÜV SÜD's CEO says complementary standards are needed for how simulation evidence is created and assessed ([MarketScale](https://www.marketscale.com/industries/industrial-iot/tv-sd-says-simulated-robot-safety-checks-could-start-production-up-to-30-sooner)). Insurers want software-version-linked validation ([Jiemian](https://www.jiemian.com/article/13735539.html)).
- **MVP scope:** clause-mapped templates, scenario-coverage metrics, and model/data version traceability.
- **Build effort:** 2–3 engineers plus a functional-safety engineer.
- **Fit and positioning:** best treated as an *output format* of products 1–3, not a standalone company.
- **Key risks:** standards lag; NVIDIA's Halos inspection lab already has ANAB accreditation.

**5. Scan-to-sim site twins (service).** This is a pre-sales and bid-support offering for integrators, priced against $80k–200k consultancy twins. It has low defensibility (NuRec is free; World Labs, Parallax and Lightwheel compete), so treat it as the onboarding step for product 1.

**6. Independent real-robot eval lab in SEA.** Low-cost evaluation cells in Singapore or Jakarta. RoboChallenge's 10% Singapore user share and overflowing demand are encouraging, but free community alternatives cap revenue. It works only as the paired-rollout supplier for product 2.

**7. Scenario and asset marketplace.** Commoditised by free SimReady libraries and Lightwheel's 2,000+ assets. Avoid it.

### Recommendation: test product 1 as the lead and product 2 as the credibility engine

**Test product 1 first, and product 2 in parallel at small scale.** The reasons:

- **Founder-market fit and white space.** Product 1 sits in the uncontested bottom-right box of the positioning matrix, where the founder's deployment scars are the go-to-market advantage.
- **Shared core.** Both products are built on the same asset: measured predicted-vs-actual outcomes. Product 1 measures this at fleet and site level; product 2 measures it at policy level.
- **Different risks.** Product 1 risks low willingness to pay and integrators keeping simulation in pre-sales; product 2 risks a crowded field. Testing both lets the team see which one breaks first.

Products 3 and 4 become expansion paths once a deployer and a certifier are on board.

### 30-day validation plan

| Week | Goal | Activities | Exit evidence |
|---|---|---|---|
| 1 | Validate the problem and who owns the budget | 15–18 interviews: 6 integrators/3PLs (Singapore, Malaysia, Thailand, Indonesia), 3 AMR OEM deployment leads (Hai, Geek+/Quicktron APAC, Locus), 3 lab eval leads, 2 certifiers (TÜV SÜD, SGS/CertX), 1–2 insurers (e.g. Zurich HK). For each, collect the last 3 change events, the cost and delay of one failed acceptance, and who signed off. Desk work: map the ISO 3691-4 and R15.08-3 management-of-change clauses | ≥8 of 12 deployers describe a re-validation event in the past 12 months with a cost; a named budget owner |
| 2 | Concierge proof | Product 1: scan one friendly site, build an Isaac Sim/Gazebo twin within 72 h, and reproduce one known historical go-live failure (merge deadlock or charger queue) from incident logs. Product 2: reproduce a PolaRiS-style correlation on open checkpoints (e.g. π0 / GR00T N1.x), using a partner lab's real rollouts or a rented cell | Failure reproduced in sim; correlation r ≥ 0.8 on our own twin, or an honest miss with a diagnosis |
| 3 | Pricing and willingness to pay | Show a mock evidence report. Test price hypotheses [Opinion, L]: per-site acceptance package (~$15k / ~$40k tiers), annual re-validation subscription, lab correlation audit (~$25k–75k per audit or per-GPU-hour plus paired rollouts). Ask a certifier whether it would review a sample annex, and an insurer whether evidence changes cover or terms | ≥3 LOIs or paid pilots ≥$10k; one certifier willing to co-pilot |
| 4 | Decide | Kill or continue memo. **Kill product 1 if** integrators say vendor pre-sales simulation is enough and no one owns a separate budget, or if AMR vendors block software-in-the-loop access. **Kill product 2 if** labs only want free Isaac Lab-Arena or insist on building in-house | A go/no-go per product; a 90-day build plan for the survivor |

---

## Top 5 insights

1. **The engine is free; the proof is not.** NVIDIA's open stack (Isaac, Newton, Omniverse per its docs, Cosmos, Isaac Lab-Arena) removed the licence revenue pool. Selling simulation outputs and reports needs no NVIDIA licence, which favours an evidence business ([Isaac Sim FAQ](https://docs.isaacsim.omniverse.nvidia.com/latest/common/license-faq.html)) [Fact, H; Opinion, M].
2. **Correlation is perishable inventory.** SIMPLER went from 0.92 to ~0.40 as policy families changed. A product that keeps re-measuring sim-to-real validity has recurring revenue built in. A static benchmark does not [Fact, H; Opinion, M].
3. **The lab-to-site gap dwarfs the sim-to-real gap.** Dyna went from ~100% in-house to 46%/87% at customer sites. Buyers care about site acceptance, which no sim benchmark measures [Fact, H].
4. **Evaluation is the only consensus use of sim.** PI, Google DeepMind, TRI, NVIDIA and world-model labs all endorse it. The 2026 seed wave (Robocurve, SafeWorld, Positronic, Physicl, Midcentury, Antioch's Series A) confirms investor appetite, and also that the lab side is filling fast [Fact, H; Opinion, M].
5. **Regulation and insurance create dated demand at the deployment end.** The EU Machinery Regulation applies from 20 Jan 2027, AI requirements come via delegated acts by 2 Aug 2028, ISO 25785-1 is still a committee draft, and insurers price with mixed simulation-plus-real methods because there is no loss history. Simulation-credibility evidence for robots has no standard and no owner [Fact, H/M].

## Top 5 open questions

1. Will integrators and 3PLs, especially in price-sensitive SEA, pay for re-validation as a separate line item, or only when certifiers or insurers require it?
2. Will Chinese AMR vendors (Geek+, Quicktron, Hai), which dominate APAC deployments, allow software-in-the-loop access to their fleet managers?
3. How fast will Applied Intuition (Dana), NVIDIA Halos and TÜV SÜD/Accenture move from AV and concept stage into non-AV robot acceptance?
4. What will notified bodies accept as valid simulation evidence for ML-based safety functions under Annex I Part A? No primary evidence of their planned procedure was found.
5. Can scene construction for a facility (not a tabletop) get to days rather than months? This decides whether product 1's margins look like software or like services.

## 10 people or companies worth interviewing

| # | Who | Why |
|---|---|---|
| 1 | Dyna Robotics (Jason Ma or deployment lead) | Productised "deployment is the eval"; knows the lab-to-site gap first-hand; potential design partner for product 3 |
| 2 | Agility Robotics (Pras Velagapudi) | First Halos adopter; recreates customer conditions in sim and on site; CE marking for Digit 5 |
| 3 | An eval lead at Apptronik, genki or Maven | Buyer persona for product 2; currently hiring to build what we would sell |
| 4 | TÜV SÜD (Physical AI Safety Suite team) | What simulation evidence a certifier will accept; possible channel |
| 5 | SGS / CertX (NB 2948) | Already offers "simulation, test bench and field validation" and software change-impact analysis; route to EU Machinery Regulation buyers |
| 6 | Zurich HK or the former Allianz APAC CUO quoted in (Re)in Asia | Whether evidence changes cover, price or limits for robot fleets in Asia |
| 7 | SESTO Robotics (Singapore) | SEA integrator that already lists fleet simulation, FAT/SAT and strict change control; tests SEA willingness to pay |
| 8 | Hai Robotics APAC (HaiQ simulation team) | Vendor simulator used at the Maersk Singapore site; tests software-in-the-loop access and partner versus competitor dynamics |
| 9 | Ambi Robotics / Ken Goldberg | Pushed a sim-rehearsed update to 30% of a production fleet; a contrarian view on sim for manipulation |
| 10 | Ted Xiao (Prometheus) | Leading voice on evaluation as the bottleneck; a reality check on whether frontier labs would buy external evaluation |

Optional competitor and partner conversations: Lightwheel (RoboFinals correlation dataset), Bifrost (usage-priced eval economics), Foretellix (porting AV coverage methods to robots).

## Method and confidence

**Method.** This report synthesises eight research notes compiled on Dec 8, 2026. They cover the stack and approaches, platform and industrial vendors, startups and investors, technology, unit economics and market size, eval-layer gaps, papers, and opinion leaders. The notes drew on primary sources where possible: vendor documentation and licensing pages, SEC filings, company press releases, arXiv papers (IDs verified on abstract pages), standards bodies, and EUR-Lex. Secondary and aggregator sources are labelled. Claims without a source URL in the notes were dropped. I did not independently re-fetch sources in this pass, so the accuracy of each citation depends on the underlying notes.

**Excluded or flagged:**

- Lightwheel's reported Sequoia-led Series B [Unverified]
- Certisto's customer list [Unverified]
- late-2026 claims about new frontier-lab robotics models [Unverified]
- a reported NVIDIA leadership change that appears in one note and conflicts with how another note treated a similar claim. It is not material to the conclusions and is excluded as unverified/conflicting

**Confidence by section:**

| Section | Confidence | Notes |
|---|---|---|
| Stack map, technology, approaches | High | Mostly primary sources, many from 2026 |
| Competitive landscape and key players | Medium–High | Funding is solid for announced rounds. Headcounts and private revenues are low-confidence estimates |
| Unit economics | Medium | Prices are primary. Data costs lean on 2026 aggregators |
| Market size | Low–Medium | Analysts disagree 3–92x. The bottom-up figure is assumption-driven |
| Products and validation plan | Opinion (Medium) | Price points are hypotheses to test, not findings |

**Biggest evidence gaps:**

- facility-scale twin build times
- AMR sim-vs-actual correlation data
- notified-body procedures for ML safety functions
- any public price for real-robot eval-as-a-service

Many foundational sources are older than 12 months and are flagged [>12mo] wherever they are used.
