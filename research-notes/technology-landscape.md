# Robotics Simulation Technology Landscape (as of Dec 8, 2026)

Conventions used in this note:
- **[F]** = fact stated by the source; **[E]** = estimate / vendor benchmark under vendor-chosen conditions; **[O]** = opinion/assessment; **[I]** = my inference.
- Confidence: **H** (primary source, recent, specific), **M** (secondary source or vendor-only numbers or older), **L** (thin or indirect).
- **(>12mo)** = published before Dec 2025, so older than the preferred 12-month window. Treat it as background.
- Throughput numbers are **not comparable across sources**. GPU, task, substeps, whether self-collision is on, and whether "FPS" includes learning time all differ. Each figure below is quoted with its conditions.

---

## Key Question 1: What has changed in the last 12 months (tools, techniques, releases)?

### Takeaway
2026 was the year the NVIDIA stack consolidated around **Newton**. Newton 1.0 went GA at GTC in March 2026. It is a Linux Foundation project built on Warp and uses MuJoCo Warp as its main solver. Isaac Sim 6.0 shipped in June 2026, and Isaac Lab 3.0 went GA in Oct 2026 with multiple backends: Newton/MJWarp, OVPhysX and Isaac Sim PhysX. Isaac Lab can now run without Isaac Sim ("kit-less"). Google DeepMind officially released MuJoCo Warp in MuJoCo 3.5 (Feb 2026) and shipped MuJoCo 4.0 (Nov 2026). AOUSD ratified OpenUSD Core Spec 1.0 (Dec 2025). Cosmos moved to Predict/Transfer 2.5 and Reason 2 (CES, Jan 2026). Generative world models (Veo-based eval, 1XWM, WorldGym) and Gaussian-splat real-to-sim (PolaRiS, SimFoundry) both turned into credible ways to **evaluate** policies, though neither is a full substitute for real-world testing.

### Cited Findings

#### A. Physics engines and frameworks: status table

| Tool | Status, late 2026 | Key facts | Conf. |
|---|---|---|---|
| **Newton** (NVIDIA + Google DeepMind + Disney Research; Linux Foundation) | **1.0 GA at GTC, March 2026.** Isaac Lab 3.0 targets Newton 1.6.1 | [F] The Linux Foundation announced Newton as a hosted project on Sept 29, 2025, giving it "vendor neutral" governance. Early participants included TUM, Peking University, Lightwheel and Style3D — [LF press release](https://www.linuxfoundation.org/press/linux-foundation-announces-contribution-of-newton-by-disney-research-google-deepmind-and-nvidia-to-accelerate-open-robot-learning) (>12mo). [F] First announced Mar 18, 2025 — [NVIDIA blog](https://developer.nvidia.com/blog/announcing-newton-an-open-source-physics-engine-for-robotics-simulation/) (>12mo). [F] Apache-2.0. Generalizes the deprecated `warp.sim`. Integrates MuJoCo Warp as its primary backend — [GitHub](http://github.com/newton-physics/newton). [F] 1.0 GA ships a stable API. Solvers: MuJoCo 3.5 (MJWarp) and **Kamino** (Disney; closed-loop linkages). **VBD** handles cables, cloth and volumetric deformables. **Implicit MPM** handles granular terrain. Also SDF-based collision, **hydroelastic contacts** (Drake-inspired), and a Warp ray-traced tiled camera that can render meshes and Gaussian splats. TRI (Drake) is partnering on contact modeling. Lightwheel is working on solver calibration and SimReady assets. Industrial users named: Skild AI, Samsung, Lightwheel — [NVIDIA tech blog, Mar 16 2026](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/) | H |
| **Isaac Lab** | **3.0.0 GA (GitHub tag Oct 20, 2026; forum announcement Oct 29, 2026)** | [F] One task API across physics, rendering and visualization backends: `newton_mjwarp`, `ovphysx` and `isaacsim_physx`; renderers `newton_renderer`, `ovrtx` and `isaacsim_rtx`. "Kit-less" execution means most workflows run without installing Isaac Sim. Newton solver paths: MuJoCo-Warp, VBD, MPM, coupled solvers, and an experimental Kamino. Includes guidance for transferring policies between PhysX and Newton. Targets Isaac Sim 6.2, Python 3.12, CUDA 13.0, Warp 1.17, Newton 1.6.1 — [Isaac Lab v3.0.0 release](https://github.com/isaac-sim/IsaacLab/releases/tag/v3.0.0); [NVIDIA forum](https://forums.developer.nvidia.com/t/nvidia-isaac-lab-3-0-now-available/387360). [F] Earlier: 2.2 (Isaac Sim 5.0), 2.3 (Isaac Sim 5.1; SkillGen and cuRobo) — [Isaac Lab release notes](https://docs.nvidia.com/isaaclab/references/release-notes). [F] Positioned as "the natural successor to Isaac Gym" — [Isaac Lab paper, arXiv 2511.04831](https://arxiv.org/abs/2511.04831) (>12mo, Nov 2025) | H |
| **Isaac Sim** | **6.0 GA June 2026; 6.2.0 out Oct 14, 2026** | [F] 6.0 adds experimental Newton support. **Only Newton's MJWarp solver is supported in Isaac Sim.** URDF/MJCF importers emit assets that can switch backends. Actuator models moved into the Newton repo so training (Isaac Lab) and testing (Isaac Sim) share them. Also adds an Isaac Sim MCP and agent skills — [NVIDIA forum, Jun 8 2026](https://forums.developer.nvidia.com/t/isaac-sim-6-0-general-availability/372621); [Isaac Sim 6.0 release notes](https://docs.isaacsim.omniverse.nvidia.com/6.0.0/overview/release_notes.html). [F] 6.2.0 dated Oct 14, 2026. Linux and Windows on x86_64 with an RTX GPU. No macOS — [Robotics Field Guide software matrix (secondary, read Nov 21 2026)](https://www.roboticsfieldguide.com/reference/software/) | H / M for 6.2 |
| **MuJoCo / MJX / MuJoCo Warp / Playground** | **MuJoCo 4.0.0 (Nov 6, 2026), 4.0.1 (Nov 11). MJWarp officially released in 3.5.0 (Feb 12, 2026). mujoco_warp v4.1.0 (Dec 1, 2026)** | [F] 4.0 adds speculative contacts against tunneling, elasto-plasticity (joint and tendon springs, 2D/3D flex yield), and splits the Python package into mujoco-core and mujoco-studio — [MuJoCo changelog](https://mujoco.readthedocs.io/en/4.0.0/changelog.html). [F] 4.0.1 fixed a sparse-Cholesky bug introduced in 4.0.0 that caused "wrong accelerations and divergence" — [4.0.1 changelog](https://mujoco.readthedocs.io/en/4.0.1/changelog.html). [F] mujoco_warp releases — [GitHub](https://github.com/google-deepmind/mujoco_warp/releases). [F] **MuJoCo Playground** (RSS 2025) is built on MJX. It does zero-shot sim-to-real for quadrupeds, humanoids, dexterous hands and arms. Its stated limitations: JIT compiles take 1-3 min, and contact cost scales with the number of *possible* contacts rather than active ones, because JAX needs static shapes. Madrona-based vision training is "still at an early stage" — [arXiv 2502.08844](https://arxiv.org/pdf/2502.08844) (>12mo). [F] **mjlab** (Jan 2026) pairs Isaac Lab's manager-based API with MuJoCo Warp — [arXiv 2601.22074](https://arxiv.org/abs/2601.22074) | H |
| **Genesis** | Active. Benchmarks covered under Q2 | [F] The physics backend is custom and Taichi-based — [GPUSimBench Table I](https://arxiv.org/html/2607.13059). Independent benchmarks: see Q2 | M |
| **ManiSkill 3 (SAPIEN)** | Mature. RSS 2025 demo paper | [F] Uses PhysX. Claims 30,000+ FPS for sim plus rendering, and 2-3x lower GPU memory than other platforms — [RSS 2025 proceedings](http://www.roboticsproceedings.org/rss21/p021.html) (>12mo). Details under Q2 | M |
| **Drake (TRI)** | Monthly releases. **v1.59.0 on Nov 17, 2026** | [F] Release cadence is roughly monthly through 2025-2026 — [Drake release notes](https://drake.mit.edu/release_notes/release_notes.html). [F] Ubuntu 22.04 support ended at v1.51.1. macOS 15 support ended at v1.57.0 — [Drake end-of-support](https://drake.mit.edu/release_notes/end_of_support.html). [O] Best fit for model-based design and contact-rich planning rather than fast stepping — [Robotics Field Guide](https://www.roboticsfieldguide.com/reference/software/) | H |
| **Gazebo** | **Jetty (LTS) released Sept 30, 2025. Harmonic LTS to May 2029. Ionic EOL Dec 2026. Next release "M" Mar 2027** | [F] Release table: Jetty EOL May 2031, Harmonic EOL May 2029, Fortress EOL May 2027 — [Gazebo releases](https://gazebosim.org/docs/latest/releases/). **Discrepancy:** the Jetty announcement said support runs to "September 2030" and named a "Kura" release for Sept 2026 — [Open Robotics Discourse](https://discourse.openrobotics.org/t/gazebo-jetty-released/50349). The current docs say May 2031 and list "M" (Mar 2027) with no K release shown. Treat the docs as current. [F] Jetty is the pairing for ROS 2 Lyrical (released May 22, 2026) — [Robotics Field Guide](https://www.roboticsfieldguide.com/reference/software/) | H (docs) |
| **PyBullet** | **Maintenance mode** | [F] Last PyPI release 3.2.7 on Jan 30, 2025, for NumPy 2 wheels. Last GitHub release 3.25 (Apr 2022). Since then, only packaging and README commits. The issue tracker is closed — [physicalfleet.io (secondary, checked Dec 6 2026)](https://physicalfleet.io/physical-ai-simulation/pybullet); [Robotics Field Guide](https://www.roboticsfieldguide.com/reference/software/) | M |
| **Webots** | Stalled releases | [F] Last stable release R2025a (Feb 4, 2025). Only nightly builds since then — [Robotics Field Guide](https://www.roboticsfieldguide.com/reference/software/) | M |
| **Isaac Gym** | Superseded | [F] NVIDIA calls Isaac Lab its "natural successor" — [arXiv 2511.04831](https://arxiv.org/abs/2511.04831). I did not find an explicit 2026 deprecation notice. [F] GaussGym (Oct 2025) still uses IsaacGym as a vectorized physics backend — [arXiv 2510.15352](https://arxiv.org/html/2510.15352v1) | M |
| **Brax** | Lives on as the RL library inside Playground | [F] Playground reports throughput with Brax PPO/SAC — [arXiv 2502.08844](https://arxiv.org/pdf/2502.08844). No separate 2026 status found | L |
| **Madrona** | Research batch renderer and simulator | [F] Uses an ECS/megakernel design with a custom XPBD physics backend — [GPUSimBench](https://arxiv.org/html/2607.13059) | M |
| Habitat 3, CoppeliaSim, Project Chrono, DiffTaichi/Taichi, RoboCasa/robosuite | **Not researched in depth (no 2026 primary sources gathered)** | See Gaps | — |

#### B. GPU-parallel throughput numbers (all with conditions)
- [F/E] **Isaac Lab paper (Nov 2025, >12mo).** "FPS" here means environment steps divided by (sim time + learning time). With 8 GPUs and 16,384 environments, the DextrAH teacher task exceeds **900,000 FPS** and Franka cabinet exceeds **1.6M FPS**. Throughput depends on single-core CPU speed because of PhysX and training-loop bottlenecks. Rendering "typically dominates" perceptive tasks. The USD-Camera runs out of memory above **48 parallel cameras** on an RTX Pro 6000. Tiled and RayCaster cameras scale to thousands of environments. Integration of LiDAR and radar with tiled rendering was described as "forthcoming" — [arXiv 2511.04831](https://arxiv.org/html/2511.04831) (H)
- [E] NVIDIA blog (Feb 2026): Isaac Lab reaches **135,000 FPS for humanoid locomotion (Unitree H1)** and **over 150,000 FPS for Franka Cabinet**. Hardware is not stated in the snippet — [NVIDIA R²D² blog](https://developer.nvidia.com/blog/r2d2-scaling-multimodal-robot-learning-with-nvidia-isaac-lab/) (M, vendor)
- [E] **MuJoCo Warp vs MJX, vendor figure:** **252x speedup for locomotion and 475x for manipulation** on an RTX PRO 6000 Blackwell — [NVIDIA, Mar 2026](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/). The Mar 2025 announcement claimed ">70x humanoid, 100x in-hand manipulation" — [NVIDIA, Mar 2025](https://developer.nvidia.com/blog/announcing-newton-an-open-source-physics-engine-for-robotics-simulation/) (M, vendor)
- [F] **MuJoCo Playground (MJX, A100, Brax PPO training throughput):** Go1 joystick flat terrain ~417k steps/s. G1 joystick ~106k. Berkeley Humanoid rough terrain ~30k. LeapCube reorient ~76k. PandaPickCube ~140k. With Madrona pixels, Cartpole ~403k and Franka ~37k steps/s. LeapCube training takes ~2,080 s on 1x 4090 and ~670 s on 8x H100 — [arXiv 2502.08844](https://arxiv.org/pdf/2502.08844) (H, >12mo)
- [F] **ManiSkill3 vs Isaac Lab v1.2 (Cartpole, RTX 4090):** physics-only speed is on par. Sim plus rendering at realistic camera settings (1x640x480, 3x320x180): ManiSkill3 runs about 2x faster with 2-4x better GPU memory. At 128 environments ManiSkill3 uses 3.5-4.4 GB vs 14.1 GB for Isaac Lab. Isaac Lab is up to ~1.2-1.25x faster at small resolutions with many environments. The authors note the comparison is not apples-to-apples: Isaac Lab's parallel renderer is ray-traced, ManiSkill's is rasterized — [arXiv 2410.00425](https://arxiv.org/html/2410.00425) (H for conditions, >12mo; Isaac Lab version is now outdated)
- [F] **GaussGym:** a 3D Gaussian Splatting renderer inside a vectorized simulator gives **>100,000 steps/s on consumer GPUs** — [arXiv 2510.15352](https://arxiv.org/html/2510.15352v1) (M, >12mo)
- Independent cross-simulator numbers (GPUSimBench, Jul 2026): see Q2.

#### C. Rendering: photoreal vs. throughput
- [F] Isaac Lab 3.0 lets users choose between "Newton Warp's high throughput or OVRTX's photorealistic visuals" — [NVIDIA forum](https://forums.developer.nvidia.com/t/nvidia-isaac-lab-3-0-now-available/387360). Physics, rendering and visualization are independent choices — [v3.0.0 release](https://github.com/isaac-sim/IsaacLab/releases/tag/v3.0.0) (H)
- [F] Isaac Sim 6.0 added "multitick rendering": cameras and RTX Lidars can be scheduled at rates set by physics time — [Isaac Sim 6.0 release notes](https://docs.isaacsim.omniverse.nvidia.com/6.0.0/overview/release_notes.html) (H)
- [F] In Playground's PPO pixel training, physics, rendering and inference together are only 9% (Cartpole) and 43% (Franka) of training time. Most time goes to CNN updates, so "we have shifted our bottleneck from collecting data to processing it" — [arXiv 2502.08844](https://arxiv.org/pdf/2502.08844) (H, >12mo)
- [O] Photoreal ray tracing is slow whatever simulator you use: "in the 10-100 FPS range depending on ray tracing settings" — [Stone Tao blog, Dec 2024](https://stoneztao.substack.com/p/the-new-hyped-genesis-simulator-is) (M, >12mo, opinion)
- [F] ManiSkill3 found that beyond 256-1024 parallel environments, visual RL rollouts get only marginally faster while GPU memory use worsens a lot — [arXiv 2410.00425](https://arxiv.org/html/2410.00425) (H, >12mo)
- [F] Gaussian splats are now a rendering primitive in simulators, not just a reconstruction output. Newton's tiled camera supports Gaussian splats — [NVIDIA](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/). Re3Sim's per-step budget is 26.6 ms physics plus 12.9 ms splat rendering — [arXiv 2502.08645](https://arxiv.org/html/2502.08645v4) (H)

#### D. Neural/generative simulation and world models
- **NVIDIA Cosmos**
  - [F] At CES (Jan 5, 2026) NVIDIA released **Cosmos Transfer 2.5, Predict 2.5 and Reason 2** on Hugging Face, plus GR00T N1.6 — [NVIDIA newsroom](https://nvidianews.nvidia.com/news/nvidia-releases-new-physical-ai-models-as-global-partners-unveil-next-generation-robots) (H)
  - [F] Predict 2.5 merges Text2World, Image2World and Video2World into one flow model. It was trained on 200M curated clips and comes in 2B and 14B sizes. Variants include robot multiview, AgiBot, **action-conditioned**, and GR00T-Dream GR1. For the action-conditioned robot variant, PSNR is 24.95 and FVD 146, vs 21.14 and 190 for Predict1-7B. Released under the NVIDIA Open Model License — [Cosmos Lab page](https://research.nvidia.com/labs/cosmos-lab/cosmos-predict2.5/) (H)
  - [F] Predict 2.5 generates up to 30 s. Transfer 2.5 is "3.5x smaller yet faster and higher quality" (first announced at CoRL, Sept 29, 2025) — [NVIDIA Research](https://research.nvidia.com/publication/2025-09_world-simulation-video-foundation-models-physical-ai) (H, >12mo)
  - [E] Vendor claim: "up to 10x higher accuracy when post-trained on proprietary or domain-specific data." Reason 2 supports a 256K context and comes in 2B and 8B — [NVIDIA tech blog, Mar 13 2026](https://developer.nvidia.com/blog/scale-synthetic-data-and-physical-ai-reasoning-with-nvidia-cosmos-world-foundation-models/); [CES forum post](https://forums.developer.nvidia.com/t/nvidia-cosmos-announcements-at-ces-2026/356629) (M, vendor)
- **Google DeepMind Genie 3** (Aug 5, 2025, >12mo)
  - [F] Generates interactive worlds from text at **24 fps, 720p, staying consistent "for a few minutes"**
  - [F] Stated limits: limited action space; difficulty modeling multiple agents; cannot accurately represent real locations; interaction lasts minutes, not hours — [DeepMind blog](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/) (H)
  - [F] A 2026 survey says Genie 3 reaches that rate "when served from Google TPU clusters," so it needs cloud deployment and adds latency for real-time control — [IEEE survey, Aug 2026](https://ieeexplore.ieee.org/document/11663588) (M)
  - No 2026 Genie 4 or Genie-for-robotics release found.
- **Veo-based robot policy evaluation** (Gemini Robotics team, arXiv 2512.10675, v. Jan 2026)
  - [F] Covers nominal, out-of-distribution and safety red-teaming evaluation. Validated against **1,600+ real-world evaluations** of 8 policy checkpoints on 5 ALOHA 2 tasks
  - [F] Ranks policies accurately. On generalization axes: **Pearson 0.86, MMRV 0.06**. Absolute predicted success rates come out *lower* than real ones
  - [F] Limitations: contact-rich interaction with small objects (objects hallucinated); rollouts only 8 s, so 1+ minute multi-view consistency remains a "key technical milestone"; human scoring was used — [arXiv 2512.10675](https://arxiv.org/html/2512.10675) (H)
- **1X World Model (1XWM)**
  - [F] Billed as the first world model for a full-body humanoid. Claim: "Given a true real-world success rate gap of 15% between two checkpoints, a World Model with 70% alignment can accurately predict the better policy with 90% success"
  - [F] Limitations: struggles with held-out objects; pose errors accumulate in locomotion and limit long-horizon navigation — [1X technical report PDF](https://www.1x.tech/1x-world-model.pdf); [1X blog, Jun 2025](https://www.1x.tech/discover/redwood-ai-world-model) (M, >12mo)
  - [F] Jan 12, 2026: 1XWM used *as a policy* on NEO. Generations "tend to be overly optimistic about task completion" and can "subtly violat[e] real-world constraints." Monocular pretraining leads to weak 3D grounding — [1X blog](https://www.1x.tech/discover/world-model-self-learning) (H)
- **Wayve GAIA**
  - [F] GAIA-3 (Dec 2, 2025): 15B parameters, latent diffusion, aimed at offline evaluation for driving. Trained with 5x the compute and ~10x the data of GAIA-2 — [Wayve](https://wayve.ai/thinking/gaia-3/) (H, just >12mo). GAIA-2 was not separately researched.
- **Meta V-JEPA 2** (Jun 2025, >12mo)
  - [F] V-JEPA 2-AC deployed zero-shot on Franka arms in two labs: **65-80% pick-and-place** with sub-goal images
  - [F] Planning with the Cosmos action-conditioned model took **4 min per action** on an RTX 4090, so a full pick-and-place exceeds an hour. V-JEPA 2-AC took **16 s per action** — [arXiv 2506.09985](https://arxiv.org/abs/2506.09985); [Meta blog](https://ai.meta.com/blog/v-jepa-2-world-model-benchmarks/) (H for setup; note this is the older Cosmos-Predict1)
- **DreamGen** (NVIDIA, CoRL 2025, >12mo)
  - [F] "Neural trajectories" from a video world model raised GR00T N1 from **11.2% to 43.2%** on 14 novel-behavior tasks. On novel environments it went from **0% to 28.5%**, with real data from only one lab environment — [CoRL 2025 paper](https://raw.githubusercontent.com/mlresearch/v305/main/assets/jang25a/jang25a.pdf); [project page](https://research.nvidia.com/labs/gear/dreamgen/) (H)
- **UniSim:** not researched (pre-2024 work). See Gaps.

#### E. Real-to-sim (Gaussian splatting / NeRF)
- [F] **PolaRiS** (RSS 2026; arXiv Dec 2025)
  - Capture: a 2-5 min phone video plus a ChArUco board, about **5-10 min of capture**
  - Pipeline: 2DGS, then TSDF, then a mesh in Isaac Sim. Automated processing takes **~30 min on an RTX 4090**. Total human effort is **<20 min**, total wall time **<1 hour per environment**
  - Results: 600 real rollouts vs 93,000 sim rollouts. **r = 0.98** on policy ranking; worst environment r = 0.81
  - Caveat from the authors: non-rigid, soft-body and complex contact behaviors "remain challenging for current simulators." The open-source video model Ctrl-World produced "heavy hallucinations" (MMRV 0.22) — [RSS 2026 paper](https://doi.org/10.15607/rss.2026.xxii.062); [proceedings PDF](https://www.roboticsproceedings.org/rss22/p062.pdf) (H)
- [F] **SimFoundry** (NVIDIA GEAR, arXiv 2606.28276, Aug 2026)
  - Zero-shot real-to-sim from a single video. Generates "digital cousins" of the scene
  - Correlation with real results: mean **Pearson 0.911, MMRV 0.018** across 7 tasks and 5 policy architectures, including π0, π0.5, GR00T N1.6/N1.7 and DreamZero
  - Object reconstruction takes **~5 min per object**; +3 min of operator tuning per object improves F1 to 0.93-0.99
  - Reports a Pearson correlation more than 0.59 higher than PolaRiS's when neither adapts the policy to the simulator — [arXiv 2606.28276](https://arxiv.org/html/2606.28276v4) (H; vendor-affiliated comparison)
- [F] **Re3Sim:** human effort for table-level reconstruction is ~52-85 s. Sim-real Pearson 0.924 vs **0.710 for RialTo** — [arXiv 2502.08645](https://arxiv.org/html/2502.08645v4) (M)
- [F] **SplatSim** (2024, >12mo): zero-shot RGB policies reached **86.25%** success vs 97.5% for policies trained on real data — [arXiv 2409.10161](https://doi.org/10.48550/arxiv.2409.10161) (H, old)
- [F] **3DGS digital twin for a Franka (Jan 2026):** **229 s** average reconstruction (range 109-349 s) vs 1,123 s for Instant-NGP NeRF on an RTX 4090. That is about 5x faster, with ~8 dB higher PSNR — [arXiv 2601.03200](https://arxiv.org/abs/2601.03200) (M)
- [F] **NVIDIA Omniverse NuRec**
  - 3D Gaussian splatting libraries that reconstruct camera or lidar data into a **USD scene**. Rendering uses gsplat over a gRPC API
  - Integrated with Isaac Sim (robotics) and with AlpaSim and CARLA (AV). Includes the "Harmonizer" diffusion fixer and the "Asset Harvester" (5 models)
  - Robotics input can be mono or stereo camera data. There is a smartphone-to-Isaac-Sim tutorial — [NVIDIA NuRec page](https://developer.nvidia.com/omniverse/nurec); [NuRec robotics docs](https://docs.nvidia.com/nurec/robotics/index.html); [How NuRec works](https://docs.nvidia.com/nurec/basics/how-nurec-works.html) (H)
  - No published reconstruction time found.
- [F] **Articulation estimation (ArtiWorld, Nov 2025, >12mo):** joint-type consistency 94.9% vs 59.0% (Articulate-Anything) and 44.6% (URDFormer). But overall object "usability" is only **56.3%**. Scene-level sim usability 60%, real-world scans 70% (7/10) — [arXiv 2511.12977](https://arxiv.org/html/2511.12977) (M)

#### F. Asset pipelines (OpenUSD, URDF, MJCF, SDF, SimReady, generative assets)
- [F] **AOUSD OpenUSD Core Specification 1.0** announced Dec 17, 2025. It covers grammar and data types, the composition algorithm, USDA/USDC/USDZ formats and a compliance framework. Version 1.1 is planned for 2026 — [AOUSD press](https://aousd.org/news/core-spec-announcement/); [AOUSD blog](https://aousd.org/blog/foundations-of-open-3d-development-introducing-aousd-core-specification-1-0/) (H)
- [F] **SimReady** is a specification framework on OpenUSD. NVIDIA initiated it; it is meant to evolve under AOUSD governance
  - Published robotics profiles: `Robotics-Prop`, `Robot-Body`, `Robot-Gripper`. Validated with `simready-validate`
  - Status is "multi-vendor... converging toward AOUSD ratification," so it is **not yet ratified**
  - Deformable bodies, AV and manufacturing are listed as "on the horizon" — [SimReady FAQ](https://docs.omniverse.nvidia.com/simready/latest/simready-faq.html); [Make a SimReady asset](https://docs.omniverse.nvidia.com/simready/latest/make-a-simready-asset.html) (H)
- [F] **Conversion pain, stated in a standards document:** ROS **REP 2006** (Accepted; updated Oct 22, 2026) says "OpenUSD and robotics XML formats (URDF, SDF, MJCF) are fundamentally mismatched paradigms... conversions are inherently lossy," because USD has no native schemas for URDF `<transmission>` or MJCF `<actuator>`. It also notes that "only the core standard specification has been ratified so far, leaving many key features for robotics uncovered." Target engines: Gazebo, Isaac Sim, Newton, Genesis, MuJoCo, O3DE — [REP 2006](https://reps.openrobotics.org/rep-0158-2006/) (H)
- [F] Converters: NVIDIA's `mujoco-usd-converter` (MJCF to USD) and DeepMind's MjcPhysics USD schemas for importing USD into MuJoCo — [NVIDIA blog, Aug 2025](https://developer.nvidia.com/blog/developers-build-fast-and-reliable-robot-simulations-with-nvidia-omniverse-libraries/) (H, >12mo). Isaac Sim 6.0 importers now apply Newton schemas — [release notes](https://docs.isaacsim.omniverse.nvidia.com/6.0.0/overview/release_notes.html)
- [F] **Generative and procedural assets and scenes:**
  - **Infinigen-Articulated:** procedural generators for 18 categories. Joints are modeled independently (no coupled joints yet). Collision meshes come from CoACD, which can slow simulation — [arXiv 2505.10755](https://arxiv.org/html/2505.10755v3)
  - **SIMART** (Mar 2026): MLLM-based articulated asset generation. Notes that multi-stage pipelines produce "physically invalid articulation" — [arXiv 2603.23386](https://arxiv.org/abs/2603.23386)
  - **PhysX-Omni** (May 2026): sim-ready generation of rigid, deformable and articulated objects. Geometry for complex structures still needs work — [arXiv 2605.21572](https://doi.org/10.48550/arxiv.2605.21572)
  - **UniPhysGen** (Jul 2026): 40K physically grounded assets — [arXiv 2607.13586](https://doi.org/10.48550/arxiv.2607.13586)
  - **EmbodiedTaskScene vs Holodeck:** robot execution success **54.4% (Holodeck) to 91.1%**, showing that LLM scene generators optimized for visual plausibility often produce scenes robots can't execute in — [IEEE CCRIS 2026](https://ieeexplore.ieee.org/document/11721971) (M)

### Inferences
- [I] **The NVIDIA stack is now a multi-engine platform. Isaac Sim is no longer the mandatory entry point.** Isaac Lab 3.0 being kit-less and Newton/MJWarp-native reduces lock-in to Omniverse Kit. NVIDIA still owns the default physics (Warp, Newton), rendering (OVRTX) and asset standard (SimReady) layers. (M)
- [I] MuJoCo's semantics are becoming the de facto rigid-body standard across both Google's and NVIDIA's ecosystems. MJWarp is Newton's primary solver and the only Newton solver supported in Isaac Sim 6.0. (M)
- [I] Gaussian-splat real-to-sim for **tabletop/cell-scale** evaluation has reached "under an hour per scene" maturity with r ≈ 0.9+ correlation. That makes simulated evaluation commercially credible for rigid pick-and-place, but not for deformables. (M)
- [I] Video world models are credible for **ranking** policies, which is the use case Veo and 1XWM validated. They are not yet credible for absolute success rates, contact-rich small objects, or long horizons. (M)

### Gaps
- No 2026 primary sources gathered for **Habitat 3, CoppeliaSim, Project Chrono, DiffTaichi/Taichi, RoboCasa/robosuite, Brax standalone, UniSim, GAIA-2, Robo-GS, RialTo (original paper), Polycam/Luma, ArchitectGPT**. Their status is "not found" in this note.
- No explicit Isaac Gym deprecation notice found (only "successor" language).
- **Time to build a twin of a whole facility** (warehouse or factory floor): not found. Only table- and cell-level numbers exist (PolaRiS <1 h; SimFoundry ~5 min/object; 3DGS twin ~4 min). No NuRec reconstruction-time figures were found.
- Whether Cosmos had a further major release after Mar 2026 (for example, a "Cosmos 3" at GTC Fall or CoRL 2026): not found in this search pass.
- Newton's industrial adoption beyond the vendor-named examples: not independently verified.

---

## Key Question 2: Where do independent benchmarks contradict vendor claims?

### Takeaway
The clearest case is **Genesis**. Its launch claim of 43M FPS fell by about 150x (to 0.29M FPS) once an independent test used realistic settings. A 2026 independent benchmark gives a mixed picture: Genesis is fastest on a Franka random-action test but ~20x slower than Isaac Lab on a contact-heavy cube-drop. **Vendor speedup multiples for MuJoCo Warp vs MJX (252-475x)** are much larger than an independent consumer-GPU measurement (~2x on Franka, ~31x on cube-drop), though hardware and versions differ. Rendering benchmarks between ManiSkill3 and Isaac Lab contradict each other depending on resolution and environment count. Neither side's headline holds in general.

### Cited Findings
- **Genesis launch claims vs. independent re-test (Dec 2024, >12mo, still the reference critique):**
  - [F] Stone Tao (ManiSkill lead, so a competitor; note the bias) found four problems with the benchmark: substeps=1; robots idle more than 90% of the time; self-collisions off by default; sleeping objects excluded
  - [F] With those corrected, Franka throughput fell **from 43M to 0.29M FPS (about 150x) on a 4090**. On a cube-picking manipulation test, Genesis was **3-10x slower than ManiSkill/SAPIEN**
  - [F] The "430,000x real time" claim drops to ~10x real time once a camera is enabled. Cubes slipped from the gripper because of solver tuning — [Stone Tao Substack](https://stoneztao.substack.com/p/the-new-hyped-genesis-simulator-is) (H for reproducible code; M overall)
  - [F] A Genesis developer said in the GitHub thread that the 10-80x figure was vs Isaac, not MJX, and defended the benchmark as "legit" — [MuJoCo discussion #2303](https://github.com/google-deepmind/mujoco/discussions/2303)
  - [F] Genesis later published a fuller benchmark report. Tao commented that the numbers "look more accurate when given the right context" — [Genesis issue #181](https://github.com/Genesis-Embodied-AI/Genesis/issues/181)
  - [O] A commenter relaying a Genesis developer said Genesis "excels at 'contact simulation'" and is not faster without it — [Substack comment, Mar 2025](https://stoneztao.substack.com/p/the-new-hyped-genesis-simulator-is/comment/100557247) (L, hearsay)
- **GPUSimBench (arXiv 2607.13059, Jul 2026, academic; aimed at IROS 2026 per the PDF filename):** RTX 5070 12 GB, dt = 0.01 s, physics only, rendering off. Self-collision enabled "where supported." Versions: ManiSkill 3.0.0b22, Genesis 0.3.11, MJX/MuJoCo 3.4.0, Playground 0.1.0, Isaac Lab 2.2.1 — [arXiv 2607.13059](https://arxiv.org/abs/2607.13059) (H for its conditions)

  | Simulator | Free-fall cubes: max envs / FPS / GPU mem | Franka random actions: max envs / FPS / GPU mem |
  |---|---|---|
  | Genesis | 2^11 / 2.23×10^4 / 7.75 GB | 2^17 / **11.12×10^6** / 6.42 GB |
  | Isaac Lab | 2^12 / **47.19×10^4** / 3.34 GB | 2^15 / 1.85×10^6 / 8.13 GB |
  | Madrona | 2^18 / 48.11×10^4 / 9.53 GB | not supported |
  | ManiSkill | 2^12 / 7.37×10^4 / 8.34 GB | 2^15 / 0.149×10^6 / 8.26 GB |
  | MJX | 2^9 / 0.53×10^4 / 10.61 GB | 2^19 / 1.91×10^6 / 10.63 GB |
  | MuJoCo Warp | 2^11 / 16.60×10^4 / 5.87 GB | 2^19 / 3.54×10^6 / 9.83 GB |
  | Playground | 2^8 / 0.0035×10^4 / 8.89 GB | 2^17 / 0.135×10^6 / 10.28 GB |

  - [I] On the articulated-arm test, Genesis 0.3.x leads, by ~6x over Isaac Lab. This **reverses** the Dec 2024 finding, which suggests Genesis has improved or this test favors it. On the many-body contact scene, Genesis is **~21x slower than Isaac Lab**. That contradicts the "excels at contact" positioning. (M; single consumer GPU, so results may not hold on data-center GPUs.)
  - [I] **MuJoCo Warp vs MJX:** the independent ratio is ~1.9x on Franka and ~31x on free-fall. NVIDIA's ratio is 252x (locomotion) and 475x (manipulation) on an RTX PRO 6000. Differences in GPU class, MuJoCo version (3.4 vs 3.5) and task make this a *gap in conditions*, not proof the vendor number is wrong. Still, a business reader should not expect two-to-three-orders-of-magnitude speedups on commodity hardware. (M)
  - [I] ManiSkill's state-only Franka throughput is ~12x lower than Isaac Lab's in GPUSimBench, even though both use PhysX. ManiSkill's own paper found physics parity on Cartpole. So results vary heavily by task. (M)
  - [F] GPUSimBench also ran a real-world rolling-ball/cube-array experiment to score "distribution-level physical fidelity" (EMD against reality). I did not retrieve the fidelity results — [arXiv html](https://arxiv.org/html/2607.13059)
- **ManiSkill3 vs Isaac Lab rendering:**
  - [F] ManiSkill3 reports about 2x speed and 2-4x memory advantages over Isaac Lab v1.2 at realistic camera resolutions. Isaac Lab is up to ~1.2x faster at small resolutions with many environments. The authors acknowledge it is "not strictly apples-to-apples" (ray tracing vs rasterization) — [arXiv 2410.00425](https://arxiv.org/html/2410.00425) (H; >12mo, old Isaac Lab version)
  - [F] NVIDIA's own paper reports the USD-Camera running out of memory above 48 cameras, consistent with the memory-pressure critique — [arXiv 2511.04831](https://arxiv.org/html/2511.04831)
- **Isaac Lab FPS claims are hard to compare:** the Feb 2026 blog's 135k/150k FPS (single setup, unstated) and the paper's 1.6M FPS (8 GPUs, including learning time) use different definitions — [NVIDIA blog](https://developer.nvidia.com/blog/r2d2-scaling-multimodal-robot-learning-with-nvidia-isaac-lab/); [arXiv 2511.04831](https://arxiv.org/html/2511.04831) (M)
- **World models: independent benchmarks undercut "visual fidelity = simulator" claims:**
  - [F] **MiraBench** (May 2026) scored 12 model configurations, including NVIDIA Cosmos-GR1 2B/14B, DreamDojo, WAN, Kling and others, against 16,000+ human judgments. Findings: "visual fidelity is a poor proxy for action fidelity"; "increasing model scale does not reliably improve action following"; "optimism bias is pervasive"; no model wins on physics adherence, action following and failure preservation together
  - [F] Example: vector-conditioned Cosmos-GR1-14B scored **30.3** on object consistency and **15.4** on bias resistance (out of 100)
  - [F] Generating one video took **~1.0-3.5 min** on 16-75 GB GPUs (e.g., Cosmos-14B ~72 GB, ~3.0 min) — [arXiv 2605.29360](https://arxiv.org/html/2605.29360) (H)
  - [F] **WorldEcho** (Aug 2026): expert-trained world models struggle with off-expert actions and produce "motion inconsistent with the commanded actions" — [arXiv 2608.24885](https://arxiv.org/abs/2608.24885) (H)
  - [F] PolaRiS found Ctrl-World mis-ranked policies (MMRV 0.22) because of hallucinations. Its authors conclude open video models are "not yet reliable enough for policy evaluation in diverse scenes" — [RSS 2026](https://doi.org/10.15607/rss.2026.xxii.062) (H)
  - [F] Positive counterpoint: **WorldGym** (ICLR 2026) got a Pearson of 0.78 with real success rates. Mean success rates differed by an average of 3.3 points (e.g., OpenVLA 70.6% real vs 67.4% in the world model) — [ICLR 2026](https://proceedings.iclr.cc/paper_files/paper/2026/file/7f5e909ac0324db03506b380c695ffaf-Paper-Conference.pdf) (H)
  - [F] On vendor-adjacent comparisons: NVIDIA's SimFoundry reports beating PolaRiS by more than 0.59 Pearson. PolaRiS fine-tunes policies on its own sim data, which SimFoundry does not, so the comparison favors the authors' protocol — [arXiv 2606.28276](https://arxiv.org/html/2606.28276v4) (M)
- **Cosmos compute cost:**
  - [F] A survey lists Cosmos at **383 s per sequence**, the slow end of a five-orders-of-magnitude efficiency range. It found memory footprint reported for only 40% of models and power use for 0% — [IEEE survey, Aug 2026](https://ieeexplore.ieee.org/document/11663588) (M)
  - [F] V-JEPA 2 measured **4 min per planning action** with the older Cosmos-Predict1 action-conditioned model — [arXiv 2506.09985](https://arxiv.org/abs/2506.09985) (H, >12mo)

### Inferences
- [I] Simulator speed numbers come from benchmarks designed by the developers. Settings such as substeps, self-collision, idle robots, object counts, renderer type and FPS definition can each move results by 10-100x. A buyer should demand a task-matched benchmark on their own hardware. (H)
- [I] No vendor-neutral, regularly updated speed-and-fidelity leaderboard exists for GPU simulators. GPUSimBench is the closest, but it is one paper on one consumer GPU. This is a gap a neutral party could fill. (M)
- [I] For world models, the field is moving from "looks real" metrics (PSNR, FVD) to action-conditioned reliability and correlation with real success rates. Vendor marketing (e.g., "10x higher accuracy" post-training) is not expressed in those terms yet. (M)

### Gaps
- No independent 2026 benchmark of **Newton 1.x vs Isaac Lab PhysX vs MuJoCo Warp standalone** on the same data-center GPU was found.
- GPUSimBench's **real-world fidelity (EMD)** results were not retrieved, so I cannot say which simulator was most physically accurate there.
- No independent replication of Genesis's 2025 benchmark report was found, beyond Tao's brief "looks more accurate" comment.
- No independent test of Cosmos Predict 2.5's "up to 10x accuracy" claim was found.

---

## Key Question 3: What remains unsolved, and what do researchers cite as the main blocker?

### Takeaway
Researchers keep naming the same blockers. First, the **action-dynamics gap** in contact-rich manipulation: friction, contact solvers, actuator timing and latency. Second, **deformables and tactile sensing**: cloth, cables, soft bodies and sensor transduction. Third, the **manual cost of building faithful scenes**, which real-to-sim is starting to fix for tabletop scenes but not for facilities. For generative world models the blockers are **physical and action consistency, optimism bias, long horizons and compute cost**. Mitigations (domain randomization, system ID, actuator networks, residual and online adaptation, sim-real co-training) are well established. They make problems manageable but do not remove them.

### Cited Findings
- **How the gap is framed and measured:**
  - [F] A 2026 survey defines the gap as G(π) = ψ_sim(π) − ψ_real(π). It argues a simulator should also be *predictive*, measured by the **Sim-to-Real Correlation Coefficient (SRCC)**
  - [F] It splits the problem into a **perception gap** (RGB-D, LiDAR, lighting, calibration, noise) and an **action-dynamics gap** (collision response, contact, friction, actuation, controller timing, deformables, terrain, fluids, proprioceptive and tactile feedback)
  - [F] It groups mitigations as: (1) calibration and explicit modeling (sensor noise, latency, actuator calibration, system ID); (2) randomization (visual and dynamics domain randomization); (3) transfer-oriented learning (robust optimization, domain adaptation, **residual learning**, online adaptation) — [ACM Computing Surveys / arXiv 2505.01458v3, Oct 2026](https://arxiv.org/html/2505.01458v3) (H)
  - [F] The more recent standard is correlation-based, not absolute: r = 0.98 (PolaRiS), Pearson 0.911 / MMRV 0.018 (SimFoundry), Pearson 0.86 / MMRV 0.06 (Veo) — sources in Q1
- **Quantified sensitivity to low-level physics** (cited in the same survey; underlying studies are older):
  - [F] Tuned collision response raised navigation SRCC from **0.603 to 0.875**
  - [F] Solver choice changed pose error from **133.61 (Bullet) to 45.46 (V-REP Newton)**
  - [F] Modeling actuator timing and noise raised real assembly success from **0% to 50%** — [arXiv 2505.01458v3](https://arxiv.org/html/2505.01458v3) (H for the citation; underlying studies are 2019-2023)
- **Contact and friction:**
  - [F] A Science Robotics review says the gap arises because "frictional contact or actuator drift, are difficult to model precisely or require parameters that are hard to measure," and that latent factors such as temperature also matter — [Sci. Robotics, Sept 2025](https://doi.org/10.1126/scirobotics.adt1497) (H, >12mo)
  - [F] Vendors are responding: Newton added SDF collision and hydroelastic contact "critical for tight-tolerance tasks such as connector insertion." MuJoCo 4.0 added speculative contacts against tunneling — [NVIDIA](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/); [MuJoCo changelog](https://mujoco.readthedocs.io/en/4.0.0/changelog.html) (H)
- **Deformables, cloth, cables, granular media, fluids:**
  - [F] The survey names a "deformation-physics failure case": cloth, garments, ropes and bags depend on material properties, friction, self-contact and multi-layer contact, so "a visually plausible simulation is insufficient" — [arXiv 2505.01458v3](https://arxiv.org/html/2505.01458v3) (H)
  - [F] A soft-robot survey cites model-form error, sensitivity to timestep and damping, and frictional-contact inaccuracy under large deformation — [ES 2026](https://doi.org/10.30919/es2073) (M)
  - [F] Product support is arriving but immature. Newton has VBD (cables, cloth, volumetric) and iMPM (granular), coupled with MJWarp. Isaac Lab 3.0 demos VBD cable insertion and MPM liquid pouring. SimReady lists deformable bodies only as "on the horizon" — [NVIDIA](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/); [Isaac Lab 3.0](https://github.com/isaac-sim/IsaacLab/releases/tag/v3.0.0); [SimReady FAQ](https://docs.omniverse.nvidia.com/simready/latest/simready-faq.html) (H)
  - [F] PolaRiS states that non-rigid, soft-body and complex-contact behaviors "remain challenging for current simulators" — [RSS 2026](https://doi.org/10.15607/rss.2026.xxii.062) (H)
- **Tactile sensing:**
  - [F] An Annual Review (Oct 2026) says tactile simulation must model contact mechanics *and* sensor transduction. Most robot simulators use simplified contact models that "cannot fully capture" the fine-grained phenomena tactile sensing needs
  - [F] Tasks involving force estimation, friction, slip or dynamic contact "require substantially more accurate modeling." Researchers often fall back to low-dimensional tactile features to transfer reliably. "Reliable sim-to-real transfer remains an open challenge." Sensor heterogeneity is called a "major obstacle" — [Annu. Rev. Control, Oct 2026](https://doi.org/10.1146/annurev-control-032125-030330) (H)
- **Other sensors (LiDAR) and latency:**
  - [F] In the Isaac Lab paper, RTX LiDAR and radar were not yet integrated with tiled rendering ("forthcoming"); Warp ray-casting is the fallback — [arXiv 2511.04831](https://arxiv.org/html/2511.04831) (H, >12mo)
  - [F] Isaac Sim 6.0 schedules RTX LiDAR by physics time — [release notes](https://docs.isaacsim.omniverse.nvidia.com/6.0.0/overview/release_notes.html)
  - [F] The survey lists latency, controller timing and actuation limits as causes of locomotion failure — [arXiv 2505.01458v3](https://arxiv.org/html/2505.01458v3)
- **Actuator models and mitigations:**
  - [F] Actuator networks are a long-standing technique: Hwangbo et al. trained an "actuator-net" on real data for a quadruped. System ID can be as manual as taking the robot apart to measure inertia (Tan et al., Minitaur) — [Essex PhD thesis, Feb 2025](https://repository.essex.ac.uk/40339/1/KVasios-PhD.pdf) (M, >12mo)
  - [F] Isaac Lab benchmarks ANYmal with an actuator network — [arXiv 2511.04831](https://arxiv.org/html/2511.04831)
  - [F] Isaac Sim 6.0 moved explicit actuator models into Newton "to reduce behavioral differences between training and testing environments" — [NVIDIA forum](https://forums.developer.nvidia.com/t/isaac-sim-6-0-general-availability/372621) (H)
  - [F] An Annual Review on the reality gap (Dec 2025) lists domain randomization, real-to-sim transfer, state and action abstractions, and **sim-real co-training** as the solution set. It says "challenges persist" — [Annu. Rev. Control, Dec 2025](https://www.annualreviews.org/content/journals/10.1146/annurev-control-031924-100130?TRACK=RSS) (M, abstract only)
- **Scene-building cost as a blocker:**
  - [F] A world-model survey: physics-based simulation "demands substantial initialization overhead, as each real-world environment must be manually reconstructed," with careful tuning of lighting and materials. This is presented as the reason to use video models — [arXiv 2601.07823v2, Sept 2026](https://arxiv.org/html/2601.07823v2) (H)
  - [F] Real-to-sim tools (PolaRiS <1 h; SimFoundry ~5 min/object) are cutting this for tabletop scenes — see Q1
- **World-model blockers:**
  - [F] Physical consistency is "the most critical axis." Current architectures show "objects appearing or disappearing spontaneously." Metrics are biased toward perceptual fidelity — [arXiv 2601.07823v2](https://arxiv.org/html/2601.07823v2) (H)
  - [F] Optimism bias is pervasive, and scale does not fix action following — [MiraBench](https://arxiv.org/html/2605.29360)
  - [F] Rollouts of 1+ minutes are an open milestone; contact with small objects hallucinates — [Veo eval](https://arxiv.org/html/2512.10675)
  - [F] Most leading models lag humans on intuitive-physics tests (IntPhys 2) — [TIIS 2026](https://doi.org/10.59717/j.tiis.2026.100018) (M)
  - [F] Latency and compute: Genie 3 needs TPU clusters; Cosmos ~383 s per sequence; the field targets sub-100 ms on-device — [IEEE survey](https://ieeexplore.ieee.org/document/11663588) (M)
- **Asset and interoperability blockers:**
  - [F] Lossy USD↔URDF/MJCF/SDF conversion. Only the USD core spec is ratified, leaving robotics semantics such as ROS interfaces and TF trees unstandardized — [REP 2006](https://reps.openrobotics.org/rep-0158-2006/) (H)
  - [F] Generated articulated assets are usable only ~56% of the time (ArtiWorld). Multi-stage pipelines yield "physically invalid articulation" (SIMART) — sources in Q1 (M)

### Inferences
- [I] **The main blocker researchers cite is the action-dynamics gap in contact-rich and deformable manipulation, not raw speed.** Throughput is high enough that rendering and learning now dominate wall-clock time (Playground, Isaac Lab). The evidence: fidelity work (hydroelastic contact, SDF, VBD/MPM, MuJoCo 4.0 plasticity), correlation-based evaluation, and repeated caveats about soft bodies in real-to-sim papers. (M-H)
- [I] The second blocker is the **labor of building and calibrating scenes and assets**: twins, material parameters, articulation, USD conversion. This is the area with the most commercial tooling activity (NuRec, SimFoundry, SimReady, Lightwheel). It is where a business could have a wedge, though facility-scale evidence is missing. (M)
- [I] Generative world models complement physics simulators for evaluation and data augmentation, especially out-of-distribution visuals. They do not replace them for contact-accurate training, given optimism bias, action-following failures and minutes of GPU per video. (M)
- [I] Maturity snapshot for business readers:
  - **Production-grade:** rigid-body locomotion RL (Isaac Lab/PhysX, MuJoCo/MJWarp, Playground)
  - **Early production:** tabletop rigid manipulation evaluation via real-to-sim splats; Newton/Isaac Lab 3.0 multi-backend
  - **Research or early access:** deformables, tactile, fluids and granular media in GPU-parallel RL; video world models as policy evaluators; generative sim-ready assets
  - **Unsolved:** reliable absolute sim-to-real numbers for contact-rich deformable tasks; long-horizon action-faithful world models (M)

### Gaps
- No single 2025-2026 source **ranks** blockers by researcher consensus (for example, a survey of practitioners). The "main blocker" conclusion is synthesized from several surveys and paper limitation sections.
- No quantitative 2026 cross-simulator measurement of **friction model accuracy** or **cable/cloth sim-to-real error** was retrieved.
- Fluids for robotics were not researched beyond the MPM pouring demo.
- Conference talk content (CoRL 2025, RSS 2025/2026, ICRA 2026 keynotes and panels) was not reviewed directly. Only papers from those venues are cited.
