# Incumbent and Platform Vendors in Robotics Simulation and Industrial Digital Twins

Research date: December 8, 2026. Anything dated before Dec 2025 is marked [OLDER THAN 12 MONTHS]. Confidence labels: H = high (primary source, recent), M = medium (credible secondary or primary but partial), L = low (aggregator, unverified, or vendor marketing claim). "Fact", "Estimate", "Opinion" labels are applied where it matters.

---

## Key Question 1: Vendor-by-vendor profile (product, customers, model/pricing, funding or revenue signal, strengths, gaps, latest dated news)

### Takeaway
NVIDIA is now the gravitational center: its sim stack (Isaac Sim, Isaac Lab, Newton, Cosmos, Omniverse) is open source or free, including free production use of Omniverse since May 2026. It makes money from GPUs and paid support, and nearly every incumbent (Siemens, Dassault, Synopsys/Ansys, PTC, Rockwell, Unity, Visual Components, CARLA) now plugs into Omniverse/OpenUSD or Isaac Sim instead of competing with it. The paid seat markets that remain are industrial (Siemens Tecnomatix, DELMIA, Visual Components, RoboDK, Emulate3D, Unity Industry) and AV/defense (Applied Intuition, Foretellix, Parallel Domain, Duality, Bifrost). Research-grade physics engines (MuJoCo, Newton, Gazebo, Webots) are free.

### Cited Findings

#### NVIDIA (Isaac Sim, Isaac Lab, Omniverse, Cosmos, Newton, GR00T, Mega)
- **Fact (H): Omniverse licensing reset.** "As of May 2026, Omniverse is freely available for both development and production use with no NVIDIA AI Enterprise subscription required. Software built with Omniverse may also be freely redistributed." Without a subscription, support is community-only. Paid NVIDIA AI Enterprise (NVAIE) is still sold for enterprise support, and there is an "embedded licensing model" for partners who redistribute: the partner gives front-line support and NVIDIA back-line. — [Omniverse Licensing docs](https://docs.omniverse.nvidia.com/ov/latest/common/NVIDIA_Omniverse_License_Agreement.html); announced on the forum Jul 1, 2026 — [NVIDIA Developer Forums](https://forums.developer.nvidia.com/t/nvidia-omniverse-licensing-change/375138)
- **Fact (H): Pre-change price.** Omniverse production required NVAIE at $4,500/GPU/year, $22,500/GPU perpetual, or $1/GPU-hour on CSP marketplaces. Secondary coverage calls this "one of the larger licensing resets NVIDIA has made." — [StorageReview, Jul 3, 2026](https://www.storagereview.com/news/nvidia-quietly-makes-omniverse-free-for-production-use)
- **Conflict / staleness flag:** NVIDIA's Omniverse Enterprise product page FAQ still says "The NVIDIA Omniverse Enterprise software subscription is $4,500 per GPU per year." This page appears out of date relative to the May 2026 licensing docs. — [NVIDIA Omniverse Enterprise page](https://www.nvidia.com/en-us/omniverse/enterprise.md)
- **Fact (H): Isaac Sim licensing.** Isaac Sim source code is Apache 2.0, and "Isaac Sim is free to use for internal R&D and development purposes." Before the change, redistributing Isaac Sim with Omniverse Kit, or delivering it as a service to third parties, required an NVAIE license. Selling only outputs (videos, reports, datasets), or only code and USD assets, required no license. A turn-key install on a client's hardware did require one. There are no per-seat limits. — [Isaac Sim License FAQ](https://docs.isaacsim.omniverse.nvidia.com/latest/common/license-faq.html). Note: this FAQ still describes the NVAIE redistribution requirement, which conflicts with the Jul 2026 Omniverse change allowing free redistribution. The difference is unresolved: it may be a page lag, or the Isaac assets license may still apply. A Jan 2026 forum reply confirms Isaac Sim and Isaac Lab are Apache 2.0 with "no restrictions on the number of users." — [NVIDIA forum, Jan 14, 2026](https://forums.developer.nvidia.com/t/isaac-sim-enterprise-license/357531)
- **Fact (H): Newton.** Newton is a Linux Foundation project founded by NVIDIA, Google DeepMind and Disney Research. Newton 1.0 GA was announced at GTC (Mar 16, 2026). It is built on Warp and OpenUSD, ships MuJoCo Warp and Disney's Kamino as rigid-body solvers, and adds VBD deformables, iMPM granular simulation, SDF and hydroelastic contacts, and a tiled camera sensor. It integrates with Isaac Sim 6.0 and Isaac Lab 3.0 (early access). Lightwheel joined to work on solver calibration and the "SimReady" asset standard. NVIDIA claims MuJoCo Warp speeds up MJX by 252x for locomotion and 475x for manipulation on RTX PRO 6000 Blackwell (vendor benchmark). — [NVIDIA Technical Blog, Mar 16, 2026](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/)
- **Fact (H): Newton beta** was contributed to the Linux Foundation on Sep 29, 2025 [OLDER THAN 12 MONTHS]. Early adopters: ETH Zurich RSL, TU Munich, Peking University, Lightwheel, Style3D. — [Linux Foundation PR](https://www.linuxfoundation.org/press/linux-foundation-announces-contribution-of-newton-by-disney-research-google-deepmind-and-nvidia-to-accelerate-open-robot-learning); [NVIDIA Newsroom](https://nvidianews.nvidia.com/news/nvidia-accelerates-robotics-research-and-development-with-new-open-models-and-simulation-libraries)
- **Fact (H): GTC 2026 (Mar 16, 2026) announcements.**
  - Cosmos 3 world foundation model.
  - Isaac Lab 3.0 early access, built on Newton 1.0 plus PhysX.
  - GR00T N1.7 in early access "with commercial licensing."
  - GR00T N2 previewed as a "world action model," slated for end of 2026.
  - Humanoid makers using Cosmos/Isaac Sim/Isaac Lab: 1X, AGIBOT, Agility, Agile Robots, Boston Dynamics, Figure, Hexagon Robotics, Humanoid, Mentee, NEURA.
  - Skild AI is partnering with Foxconn on Blackwell assembly.
  - KION + Accenture are building Omniverse warehouse twins to train Jetson-based autonomous forklifts for GXO.
  - Azure and Nebius are integrating the "Physical AI Data Factory" blueprint (customers: FieldAI, Teradyne Robotics, Hexagon Robotics on Azure; RoboForce on Nebius). CoreWeave is integrating Isaac Lab. Alibaba Cloud is integrating the full stack.
  - Disney is using Kamino for Olaf and BDX droids.

  — [NVIDIA Newsroom, Mar 16, 2026](https://nvidianews.nvidia.com/news/nvidia-and-global-robotics-leaders-take-physical-ai-to-the-real-world)
- **Fact (H): GTC Berlin (Oct 2026).** NVIDIA expanded Isaac with a humanoid reference design (Agile Robots, on Jetson Thor and GR00T), new Isaac tools, datasets and runtime, and Cosmos tools to train and evaluate world models. — [NVIDIA Q3 FY27 press release, Nov 17, 2026](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/)
- **Fact (M): Latest customer blog, Dec 1, 2026.** LG Electronics deployed its CLOiD humanoid, built on GR00T, at its Tennessee washing-machine factory. Another company (name truncated in the snippet) uses Isaac Lab with Newton for GPU rack assembly. — [NVIDIA Blog, Dec 1, 2026](https://blogs.nvidia.com/blog/america-safer-robots-grow-build-produce/)
- **Fact (H): Mega blueprint.** Mega went to preview on Mar 18, 2025 [OLDER THAN 12 MONTHS]. Early users: Schaeffler + Accenture (Agility Digit fleets), Hyundai Motor Group (Boston Dynamics Atlas), Mercedes-Benz (Apptronik Apollo), Pegatron, Foxconn. — [NVIDIA Newsroom, Mar 18, 2025](https://nvidianews.nvidia.com/news/nvidia-omniverse-physical-ai-operating-system-expands-to-more-industries-and-partners). It was expanded to factory-scale twins on Oct 28, 2025 [OLDER THAN 12 MONTHS]. Siemens was the first software supporter, FANUC and Foxconn Fii the first robot OEMs. Belden, Caterpillar, Foxconn (Houston plant), Lucid, Toyota (via idealworks iw.sim, Georgetown KY), TSMC (Phoenix fab plus Isaac robotics) and Wistron build Omniverse factory twins. — [NVIDIA Newsroom, Oct 28, 2025](https://nvidianews.nvidia.com/news/nvidia-us-manufacturing-robotics-physical-ai)
- **Fact (H): Cloud availability.**
  - The Omniverse Enterprise/Production Workstation AMI on AWS Marketplace (g6e, L40S) costs $1.00/hr software on top of EC2 costs. — [AWS Marketplace listing](https://aws.amazon.com/marketplace/pp/prodview-pd4ppplgipati)
  - NVAIE is listed on the AWS, Azure, Google Cloud and Oracle marketplaces: $1/hr/GPU pay-as-you-go plus instance cost, a free dev tier or BYOL, and private offers for 1–3 years. — [NVIDIA AI Enterprise pricing guide](https://docs.nvidia.com/ai-enterprise/planning-resource/licensing-guide/pricing/)
  - Azure Marketplace has preconfigured Omniverse instances and Kit App Streaming on A10 GPUs; AWS has G6e virtual desktops (Mar 2025) [OLDER THAN 12 MONTHS]. — [NVIDIA Newsroom, Mar 18, 2025](https://nvidianews.nvidia.com/news/nvidia-omniverse-physical-ai-operating-system-expands-to-more-industries-and-partners)
  - "Omniverse on DGX Cloud" is offered as a fully managed Kit App Streaming option. — [NVIDIA Omniverse Enterprise page](https://www.nvidia.com/en-us/omniverse/enterprise.md)
- **[Removed]** An unverified claim about an NVIDIA leadership change was removed from this published copy. Sources conflicted and it is not material to this research.

#### Google DeepMind (MuJoCo, MJX, MuJoCo Warp, Playground)
- **Fact (H): MuJoCo 4 and Playground 1.0** were released Nov 6–7, 2026. MuJoCo gets about 3.6M PyPI downloads/month, has more than 16K GitHub stars, and saw about 2K commits from more than 45 external contributors in the past year. 4.0 adds:
  - MuJoCo Studio
  - implicit soft bodies (solids, shells, rods)
  - speculative contacts
  - a multi-world CPU batch API
  - a browser/WASM build
  - `mujoco.sysid` for system identification
  - roughly 70 robot models in Menagerie

  — [GitHub Discussion #3773, Nov 7, 2026](https://github.com/google-deepmind/mujoco/discussions/3773)
- **Fact (H):** MuJoCo 4.1.0 (Dec 1, 2026) made CPU stepping about 1.4x faster on average. MuJoCo Warp was officially released in 3.5.0 (Feb 12, 2026). — [MuJoCo releases](https://github.com/google-deepmind/mujoco/releases); [Changelog](https://mujoco.readthedocs.io/en/stable/changelog.html)
- **Fact (H): MuJoCo Warp.** It is Apache 2.0, "maintained by Google DeepMind and NVIDIA as part of the Newton project," and requires an NVIDIA GPU for fast simulation. Isaac Lab integrates it via Newton. Differentiability is not yet available. — [mujoco_warp GitHub](https://github.com/google-deepmind/mujoco_warp/)
- **Business model:** free and open source (Apache 2.0). No direct monetization found.
- **Related:** Intrinsic (Alphabet) joined Google as a distinct group on Feb 25, 2026 and works "closely with Google DeepMind" (see Intrinsic below).

#### Unity (Unity Industry, Simulation Pro)
- **Fact (H): Pricing.** Unity Industry lists at **$4,950/yr per seat**. It is required for non-game use by companies with more than US$1M in finances. Floating and consumption-based options are quote-only. — [Unity Industry page](https://unity.com/products/unity-industry)
- **Fact (H): Simulation Pro.** Unity Simulation Pro entered early access on Sep 22, 2026. It includes a URDF importer, LiDAR/camera/IMU sensors, ROS 2 support and a headless Linux target, and needs Unity 6.3+ and a Unity Industry license. Named robotics users: KITECH (100,000+ labeled human-robot frames in 14 weeks), Medtronic (Hugo surgical twin, 195 procedures), TIER IV (AWSIM), Seiko Epson (RC+ 8.0), SpiraTec (30% faster commissioning), SEW-EURODRIVE. — [Unity blog, Sep 22, 2026](https://unity.com/blog/unity-simulation-pro-early-access); [Unity robotics page](https://unity.com/solutions/robotics)
- **Opinion (M):** Robot24 notes there is no independent testing, and that the customer examples predate the package. — [Robot24, Sep 22, 2026](https://robot24.com/unity-opens-simulation-pro-early-access-for-robotics-developers)
- **Fact (H): USD interop.** The Unity USD Toolkit (experimental, Q4 2026) round-trips USD and live-syncs with NVIDIA Isaac Sim. "Industry AI Workflows" (Oct 2026) let customer AI agents prepare CAD data. — [Unity blog, Oct 30, 2026](https://unity.com/blog/unity-industry-product-releases-2026)
- **Unity revenue split for Industry/robotics:** not found.

#### Epic Games / Unreal Engine, and CARLA
- **Fact (H): Unreal licensing.** Free under $1M revenue. Above that, a 5% royalty for runtime apps licensed to third parties, or **$1,850/seat/year** for non-runtime commercial use (includes Twinmotion and RealityScan). — [Unreal license page](https://www.unrealengine.com/en-US/license)
- **Fact (M; vendor marketing): Epic's robotics positioning.** Epic says UE5 "is becoming the platform of choice for robotics simulation." It cites CARLA, Duality Falcon (users: NASA-JPL, Honeywell, DARPA, P&G) and SAS + Georgia-Pacific (AGV digital twin pilot). — [Unreal Engine spotlight, Apr 8, 2026](https://www.unrealengine.com/spotlights/ue5-is-becoming-the-platform-of-choice-for-robotics-simulation)
- **Fact (H): CARLA 1.0** was released Nov 17, 2026. It runs on UE 5.8 (CARLA's own engine fork) and is described as an "agentic platform" (AI agents can install and run scenarios). It integrates NVIDIA NuRec, Cosmos and DLSS 4.5, adds ray-traced lens cameras, restores 15 maps, and includes an OpenStreetMap Digital Twin Tool preview (Barcelona Eixample example). — [CARLA blog, Nov 17, 2026](https://carla.org/2026/11/17/release-1.0/)
- CARLA business model: open source (code and assets free). Funding/consortium details beyond a "sponsor and consortium member Synkrotron" mention (Dec 2024) were not found. — [CARLA 0.10.0 post](https://carla.org/2024/12/19/release-0.10.0/) [OLDER THAN 12 MONTHS]

#### Microsoft (AirSim retired; Project AirSim)
- **Fact (H):** Microsoft Research says AirSim (2017) "is now archived... no further updates will be made." — [Microsoft Research](https://www.microsoft.com/en-us/research/project/aerial-informatics-robotics-platform/)
- **Fact (H):** Microsoft discontinued the Project AirSim initiative in 2025. Former AirSim/Project AirSim engineers now maintain it at IAMAI Consulting Corp under the MIT license, with paid professional services. Project AirSim 1.0 supports JSBSim fixed-wing, ROS 2 and UE 5.7. Microsoft's AirSim repo points users to IAMAI's repo. — [iamaisim/ProjectAirSim GitHub](https://github.com/iamaisim/ProjectAirSim); [IAMAI site](https://iamaisim.com/)
- **Fact (L; aggregator):** Project AirSim v1.1.0 (Sep 24, 2026) added UGV control and UE 5.8. The community fork Cosys-AirSim v3.5.0 (Sep 16, 2026) also runs on UE 5.8. — [Hivebook](https://hivebook.wiki/wiki/airsim-drone-and-vehicle-simulator-deprecated-cosys-airsim-fork)
- **Microsoft's current role:** Azure hosts NVIDIA's Physical AI Data Factory blueprint (see NVIDIA above). Microsoft no longer ships its own robotics simulator. — [NVIDIA Newsroom, Mar 16, 2026](https://nvidianews.nvidia.com/news/nvidia-and-global-robotics-leaders-take-physical-ai-to-the-real-world)

#### AWS (RoboMaker retired; current offering)
- **Fact (H):** AWS RoboMaker was discontinued on Sep 10, 2025, after which console and resource access ended. AWS points users to AWS Batch for containerized simulations. — [AWS RoboMaker docs](https://docs.aws.amazon.com/robomaker/latest/dg/simulation-running.html); The Robot Report described it as having "failed to gain traction" (Sep 10, 2025) [OLDER THAN 12 MONTHS] — [The Robot Report](https://www.therobotreport.com/aws-robomaker-shuts-down-after-failing-to-gain-traction/)
- **Fact (H): Current offering.** AWS now offers reference guidance rather than a first-party simulator: NVIDIA Isaac Sim/Isaac Lab containers on GPU EC2, orchestrated by AWS Batch, plus IoT Greengrass on the edge (e.g., Jetson Thor), SageMaker for retraining, and Kinesis Video and S3 for data. — [AWS Guidance for Physical AI for Robotics](https://docs.aws.amazon.com/solutions/physical-ai-for-robotics-on-aws/); [AWS Industries blog, Apr 15, 2026](https://aws.amazon.com/blogs/industries/accelerating-physical-ai-with-aws-and-nvidia-building-production-ready-applications-with-simulation-and-real-world-learning/)
- **Inference:** AWS monetizes through GPU instances and marketplace NVAIE ($1/GPU-hr), not through simulator software.

#### Siemens (Tecnomatix / Process Simulate, Digital Twin Composer, Altair, NVIDIA partnership)
- **Fact (H): FY2026 (ended Sep 30, 2026).**
  - Siemens digital business revenue grew 16% to €10.9B.
  - Digital Industries (DI) software revenue grew 13% comparable to €7.2B, with ARR up 12% to €6.1B.
  - DI overall: revenue €19.68B, profit margin 19.1%.

  — [Siemens press release, Nov 12, 2026](https://press.siemens.com/global/en/pressrelease/outstanding-fiscal-2026-performance-industrial-ai-drive-future-growth); [Siemens Q4 FY26 earnings release](https://assets.new.siemens.com/siemens/assets/api/uuid:11b1a70b-f540-45bb-824f-0b3fbb927e1b/dHQCOPR202611097494EN.pdf)
- **Fact (H): From the earnings call.** About 5% of DI software revenue in FY2026 was attributable to AI/industrial AI. The SaaS transition is "now completed." Altair "met our ambitious revenue targets for fiscal 2026" with first revenue synergies. Altair and Dotmatics integration costs cut Q4 DI margin by 0.6 pts. FY27 DI margin guidance is 20–22%. — [Investing.com transcript, Nov 12, 2026](https://www.investing.com/news/transcripts/earnings-call-transcript-siemens-lifts-outlook-after-strong-q4-2026-growth-93CH-5020564)
- **Fact (H): Siemens–NVIDIA (CES, Jan 6, 2026).** The companies expanded their partnership to build an "Industrial AI operating system." Siemens will "complete GPU acceleration across its entire simulation portfolio" and use PhysicsNeMo. The first AI-driven adaptive factory starts in 2026 at Siemens Electronics Factory Erlangen. Customers evaluating: Foxconn, HD Hyundai, KION Group, PepsiCo. — [NVIDIA Newsroom, Jan 6, 2026](https://nvidianews.nvidia.com/news/siemens-and-nvidia-expand-partnership-industrial-ai-operating-system)
- **Fact (H): Digital Twin Composer** launched at CES 2026. It combines Tecnomatix, Line Designer, Teamcenter and Simcenter with NVIDIA Omniverse libraries, and claims it can identify "up to 90% of issues virtually" (vendor claim). — [Siemens Tecnomatix blog, Jan 7, 2026](https://blogs.sw.siemens.com/tecnomatix/igniting-the-industrial-ai-future-roland-busch-at-ces-2026-introducing-digital-twin-composer/). Users per NVIDIA: Foxconn, HD Hyundai, PepsiCo, KION. — [NVIDIA Newsroom, Mar 16, 2026](https://nvidianews.nvidia.com/news/nvidia-and-global-industrial-software-giants-bring-design-engineering-and-manufacturing-into-the-ai-era)
- **Fact (H):** Schaeffler uses Siemens apps on Omniverse for twins across its 100+ plants and integrates Mega via Wandelbots NOVA and Azure (Jun 2025) [OLDER THAN 12 MONTHS]. — [NVIDIA Newsroom, Jun 11, 2025](https://nvidianews.nvidia.com/news/nvidia-builds-worlds-first-industrial-ai-cloud-to-advance-european-manufacturing)
- **Process Simulate / Tecnomatix list pricing:** not found. Quote-only.

#### Dassault Systèmes (DELMIA, 3DEXPERIENCE)
- **Fact (H): Q3 2026.**
  - Total revenue €1.55B, +5% constant currency; ARR €4.50B, +6%.
  - 3DEXPERIENCE software +25%; cloud +14%.
  - Industrial Innovation (which includes DELMIA) €753M, +5%.
  - FY2026 guidance raised to €6.399–6.459B.

  — [Dassault Q3 2026 PR, Oct 28, 2026](https://investor.3ds.com/news-releases/news-release-details/dassault-systemes-strong-q3-performance-improved-fy26-objectives/)
- **Fact (H): Earnings call.** Dassault cites about 100 strategic customer partnerships for agentic "Virtual Companions." At GTC Berlin it showed Virtual Twins with Volkswagen, and Agile Robots humanoids in an Audi factory twin built with "Industry World Models." — [Dassault Q3 2026 call script](https://investor.3ds.com/static-files/836f5d88-e042-43be-a085-f099ca534316)
- **Fact (H):** At GTC Berlin (Oct 20–22, 2026) Dassault demoed DELMIA "Physical AI for manufacturing" virtual-twin factories with NVIDIA. — [3DS media alert](https://www.3ds.com/newsroom/media-alerts/dassault-systemes-showcases-ai-powered-virtual-twin-factories-nvidia-gtc-berlin-2026)
- **DELMIA-specific revenue and list pricing:** not found. DELMIA is not broken out from Industrial Innovation.

#### Ansys / Synopsys
- **Fact (H): AVxcelerate.** Ansys AVxcelerate Sensors 2026 R1 integrates NVIDIA Omniverse and NIM for asset preparation and physics-based camera, radar, lidar and thermal simulation, including a new Light Propagation Engine. — [Ansys/Synopsys blog, Mar 16, 2026](https://ansys.synopsys.com/blog/2026-r1-avxcelerate-sensors-software)
- **Fact (H): Robotics via Isaac Sim.** ADI's Isaac Sim environment is "augmented with Synopsys physics" (Ansys Mechanical, AVxcelerate) for tactile-sensing and ToF benchmarks. Early adopter: Kawasaki Heavy Industries. — [Synopsys PR, GTC 2026, Mar 16, 2026](https://www.prnewswire.com/news-releases/synopsys-showcases-nvidia-partnership-impact-and-ecosystem-innovation-at-gtc-2026-302715123.html)
- **Fact (H):** Synopsys solvers are integrated across Omniverse, Isaac Sim and Halos, with uses including "feeling in robotic hands" and manufacturing-line optimization. — [Synopsys PR, Dec 1, 2026](https://www.prnewswire.com/news-releases/synopsys-showcases-engineering-and-design-achievements-on-anniversary-of-strategic-partnership-with-nvidia-302953206.html)
- **Fact (H):** Krones runs Ansys Fluent on Azure with Omniverse for bottling-line twins. — [NVIDIA Newsroom, Mar 16, 2026](https://nvidianews.nvidia.com/news/nvidia-and-global-industrial-software-giants-bring-design-engineering-and-manufacturing-into-the-ai-era)
- **Synopsys simulation segment revenue and Ansys pricing:** not researched / not found.

#### PTC
- **Fact (H): Onshape → Isaac Sim (Mar 17, 2026).** A cloud-native Onshape-to-Isaac Sim workflow, built on AWS, where simulation updates automatically when CAD changes. Named user: FANUC America. — [PTC press release](https://www.ptc.com/en/news/2026/ptc-announces-onshape-nvidia-isaac-sim-workflow)
- **Fact (H): Omniverse integration.** NVIDIA has been a PTC Windchill customer for "over 20 years." Omniverse is being integrated into Creo and Windchill, and PTC joined AOUSD. — [PTC/NVIDIA video, Mar 31, 2026](https://www.ptc.com/en/resources/digital-download/nvidia-customer-video)
- **Fact (M): Vuforia divestiture.** PTC completed the sale of Vuforia to LLStudio (parent of frontline.io) on Dec 1, 2026; terms were not disclosed. — [VR.org, Dec 8, 2026](https://vr.org/articles/vuforia-engine-sale-completed-frontline-io-llstudio-ptc-2026)
- **Inference:** PTC is a feeder of CAD/PLM data into NVIDIA sim, not a robotics simulator vendor.

#### Cyberbotics (Webots)
- **Fact (H):** Webots R2027a was released Dec 3, 2026, adding three robot models, Blender-style navigation and better URDF export. — [Webots GitHub releases](https://github.com/cyberbotics/webots/releases/)
- **Fact (L; aggregator):** Webots is Apache-2.0 (open source since Dec 2018). R2027a is the first release since R2025a (Feb 2025). Optional paid support: Premier Service Standard CHF 500/yr and Deluxe CHF 2,500/yr. — [PhysicalFleet](https://physicalfleet.io/physical-ai-simulation/webots). Cyberbotics' own pricing page was not verified.
- **Inference:** Webots is mainly an education and research tool. It released slowly (a roughly 22-month gap between releases).

#### Coppelia Robotics (CoppeliaSim)
- **Fact (M; secondary):** CoppeliaSim EDU is free for non-commercial academic use, Player is free but run-only, and Pro is the paid commercial edition. — [Smashing Robotics, Sep 2026](https://www.smashingrobotics.com/gazebo-vs-webots-vs-coppeliasim-compared/)
- **Estimate (L):** Pro is sold as annual or perpetual seats. Pro and Lite prices are "quote-only"; Lite is a runtime with a minimum of about 10 copies. — [rfp.wiki, Sep 30, 2026](https://www.rfp.wiki/artificial-intelligence/robotics-ai-development-platforms/coppeliasim/intrinsic)
- **List price:** not found.

#### Open Robotics / Intrinsic (Gazebo, Flowstate, Intrinsic Core)
- **Fact (H):** Intrinsic joined Google on Feb 25, 2026 as a distinct group working with Google DeepMind, Gemini and Google Cloud. Flowstate is a "web-based development environment and simulation engine." Customers include Foxconn (a joint venture formed in 2025). — [Intrinsic blog, Feb 25, 2026](https://www.intrinsic.ai/blog/posts/intrinsic-joins-google-to-accelerate-physical-ai); [The Robot Report, Feb 26, 2026](https://www.therobotreport.com/intrinsic-is-joining-google-to-advance-physical-ai-in-robotics/)
- **Fact (H):** FANUC robots (including the CRX) are being integrated into the Intrinsic Platform and Flowstate, and FANUC now supports ROS (May 13, 2026). — [Intrinsic blog](https://www.intrinsic.ai/blog/posts/accelerating-physical-ai-fanuc-integrates-with-intrinsic-and-flowstate)
- **Fact (H): Intrinsic Core (ROSCon, Sep 22, 2026).** An open-source (Apache 2.0) release that includes Intrinsic Control, motion and grasp planning, pose estimation via NVIDIA FoundationPose, and "simulation services, powered by Gazebo," plus an Open Machine Tending reference solution (FANUC, UR). Enterprise services (advanced AI models, Flowstate, cloud) remain paid. — [Intrinsic blog, Sep 22, 2026](https://www.intrinsic.ai/blog/posts/introducing-intrinsic-core)
- **Flowstate pricing:** not public (demo / trusted-tester sales). — [rfp.wiki (L)](https://www.rfp.wiki/artificial-intelligence/robotics-ai-development-platforms/coppeliasim/intrinsic)

#### FS Studio
- **Fact (H; vendor site):** FS Studio is a services firm, not a platform. It builds facility twins, sim-ready robots and assets (USD, MJCF, UE5) and scenario libraries across Isaac Sim, MuJoCo, UE5, Unity, FlexSim and Emulate3D. It sells four engagement tiers (Pilot → Full Simulation) and is an NVIDIA Partner and Unreal Silver Partner. Named case: Oversonic Robotics. — [FS Studio services page](https://fsstudio.com/robotic-simulation-services/)
- **Fact (H):** FS Studio built the LimX TRON 1 bipedal patrol robot twin in Isaac Sim and Isaac Lab (Feb 25, 2026). — [FS Studio case study](https://fsstudio.com/case-study/case-study-fs-studio-nvidia-omniverse-simulation-foundation-tron-1/)
- **Funding and revenue:** not found.

#### Visual Components (KUKA group)
- **Fact (H; vendor's own blog):** Visual Components Premium Simulation costs **€13,000/year**. OLP is sold separately as Premium OLP at a higher price that is not stated. A 30-day trial is available. The library has more than 4,000 components and more than 2,350 robot models, with OLP for more than 22 brands. FactoryLens is an add-on Omniverse viewport; the earlier one-way Omniverse Connector was discontinued. Visual Components benchmarks "enterprise platforms" at €20,000+/yr and cheaper alternatives at €5,000–8,000/yr. — [Visual Components blog (DE), Aug 31, 2026](https://www.visualcomponents.com/de/blog/fertigungssimulation-worauf-du-2026-achten-solltest/)
- KUKA ownership was not re-verified in this pass. KUKA OLP integration is shown on a reseller page. — [CMS Co.](https://www.cms-cor.com/en/product/visualcomponents/grade/)

#### RoboDK
- **Fact (H):**
  - Professional: **$3,995** perpetual, with 1 year of maintenance; maintenance is then $1,500/yr.
  - Robot Calibration: **$17,995**.
  - Educational: **$145/yr** (up to 1,000 instructions).
  - Trial: 30 days, limited to 50 instructions.
  - Enterprise and OEM: quote-only.

  — [RoboDK pricing](https://robodk.com/pricing)
- **Fact (M):** The Japanese reseller IDEC posted a "price revision" notice on Feb 9, 2026; regional pricing changes, details not seen. — [IDEC FS news](https://idec-fs.com/en/robodk/News/)

#### Rockwell Automation (Emulate3D)
- **Fact (H): Product and history.** Emulate3D (acquired from SimPlan in 2019) does virtual commissioning on an Unreal-based renderer. It has four physics engines (PhysX, Bullet, Algoryx AGX Dynamics), HIL to Rockwell, Siemens, B&R and Beckhoff hardware, and SIL via Logix Echo and PLCSIM Advanced. At Automation Fair (Nov 2026) Rockwell announced Omniverse, RTX and OpenUSD integration. Emulate3D Factory Test orchestrates multi-workstation factory-scale simulations. — [Machine Design, Nov 19, 2026](https://www.machinedesign.com/cad-cam-software/news/55420248/rockwell-automation-rockwell-integrates-emulate3d-virtual-twin-software-with-nvidia-omniverse); [Rockwell product page](https://www.rockwellautomation.com/en-us/products/software/factorytalk/designsuite/emulate3d-digital-twin.html)
- **Fact (H): Named Factory Test users.** ATC Automation & Robotics, RidgeTech, Pearson Packaging Systems, and an unnamed "leading logistics company" (cross-dock). — [NVIDIA customer story](https://www.nvidia.com/en-us/case-studies/rockwell-automation/)
- **Pricing:** not found.

#### Applied Intuition (AV sim → "physical AI", defense)
- **Fact (H):** Series F of $600M at a $15B valuation (Jun 17, 2025) [OLDER THAN 12 MONTHS], led by BlackRock and Kleiner Perkins. — [Applied Intuition blog](https://www.appliedintuition.com/blog/series-f)
- **Fact (M; Bloomberg via secondary):** In talks (Nov 11, 2026) to raise at least $1.5B at about $30B, led by General Catalyst (about $250M). Revenue target is more than $560M for FY2026 (+19% vs $474M), with forecasts of more than $1B in 2027 and $1.8B in 2028. No deal announced. — [Investing.com, Nov 11, 2026](https://www.investing.com/news/stock-market-news/applied-intuition-in-talks-to-raise-15b-at-30b-valuation-bloomberg-reports-5019616); [TechTimes, Nov 12, 2026](https://www.techtimes.com/articles/330520/20261112/applied-intuition-valuation-could-double-30-billion-though-2026-revenue-target-rises-just-19.htm)
- **Estimate (L): Sacra.** About $830M ARR in 2025 (2x YoY), with roughly 33% of revenue from sim and testing and sales to 18 of the top 20 OEMs. This conflicts with Bloomberg's $474M booked revenue; they are different metrics and Sacra's figure is unaudited. — [Sacra, May 4, 2026](https://sacra.com/research/applied-intuition-at-830m-year/)
- **Fact (M): Expansion.** TRATON ONE OS (Mar 31, 2026), Komatsu (Sep 2025), and the Pentagon CDAO "Autonomy Factory" selection (May 2026). Other partners: HII, Honda, Humain. — [TechTimes](https://www.techtimes.com/articles/330520/20261112/applied-intuition-valuation-could-double-30-billion-though-2026-revenue-target-rises-just-19.htm); [Investing.com](https://www.investing.com/news/stock-market-news/applied-intuition-in-talks-to-raise-15b-at-30b-valuation-bloomberg-reports-5019616). Expansion is into vehicle-like machines (trucks, mining, defense, ships). No humanoid or manipulation simulation product was found.

#### Foretellix
- **Fact (H): Product.** Foretify "Physical AI toolchain" with an NVIDIA Alpamayo reference solution (Jun 1, 2026), integrated with Omniverse NuRec and Cosmos. — [Foretellix PR](https://www.foretellix.com/nvidia-alpamayo-reference-solution-to-scale-ai/). Integrated with DRIVE AV (Oct 28, 2025) [OLDER THAN 12 MONTHS]. — [Foretellix PR](https://www.foretellix.com/foretellix-foretify-physical-ai-toolchain-integrates-with-nvidia-drive-av/)
- **Fact (H):** Laid off 29 employees (about 18%) in Jan 2026. Has raised $135M to date. — [Calcalist Ctech, Jan 8, 2026](https://www.calcalistech.com/ctechnews/article/hjjj7b6vzx)
- **Fact (M; founder interview):** "Close to break-even," mid-fundraise (Nov 2026). Strategic investors include Volvo, NVIDIA and Woven by Toyota. Testimonials from NVIDIA, Torc, Woven and Mazda. Robotics is described as a possible next market, not a current product. — [Mr. 6 Foundation, Nov 13, 2026](https://www.mr6.foundation/found/foretellix-chip-testing-for-driverless-cars)

#### Parallel Domain
- **Fact (H; stale):** $30M Series B led by March Capital (Nov 2022) [OLDER THAN 12 MONTHS]. At that time: 2.5x revenue growth, "multiple customers with seven figure annual subscriptions," and customers Google, Continental, Woven Planet and TRI. — [Parallel Domain](https://paralleldomain.com/resources/parallel-domain-raises-30-million-series-b-to-super-train-ai)
- **Fact (M; competitor-authored):** Per a competitor's comparison (Oct 2026), Parallel Domain now positions as "production-grade reconstruction and sensor simulation" (PD Replica, PD Sim) across automotive, drones, robotics and defense. Customers named: Toyota, Woven, Zenseact. — [Bifrost blog, Oct 2, 2026](https://www.bifrost.ai/blog/synthetic-data-platforms-compared/)
- **Funding after 2022:** not found.

#### Duality AI (Duality Robotics; Falcon)
- **Fact (M): Product and pricing.** Falcon is an Unreal-based digital twin simulator with Python API, ROS/ROS2, IR and SAR sensors, and a "Vibe Sim" copilot. There is a free Share tier, an EDU tier at $20/mo (non-commercial), and commercial Site and Twin tiers through sales. Customers: P&G, KEF Robotics, Honeywell Aerospace, and a US Army XM30 contract (Apr 2025). — [Bifrost comparison, Oct 2, 2026](https://www.bifrost.ai/blog/synthetic-data-platforms-compared/); Epic also cites NASA-JPL and DARPA. — [Unreal spotlight, Apr 8, 2026](https://www.unrealengine.com/spotlights/ue5-is-becoming-the-platform-of-choice-for-robotics-simulation)
- **Fact (M): Funding.** $12M Series A (Dec 2021) [OLDER THAN 12 MONTHS] from Drive Capital, HG Ventures, AngelPad and others; total about $15.1M. — [Dealroom](https://app.dealroom.co/companies/duality); PitchBook says $14.8M raised, 33 employees. — [PitchBook](https://pitchbook.com/profiles/company/303050-08). No round after 2021 was found.

#### Bifrost AI
- **Fact (H; stale):** $8M Series A led by Carbide Ventures (Oct 30, 2024) [OLDER THAN 12 MONTHS], with participation from Airbus Ventures, Peak XV's Surge and others; $13.7M total. Annual subscription model. — [TechCrunch](https://techcrunch.com/2024/10/30/bifrost-ai-raises-8m-for-its-3d-and-ai-data-generation-platform/)
- **Conflicts:** PitchBook says $9.7M total. — [PitchBook](https://pitchbook.com/profiles/company/436177-00). One aggregator lists the backers as "Sequoia Capital, Lux Capital and Airbus Ventures," which conflicts with TechCrunch; treat it as unreliable. — [roboticsdatacompanies.com](https://roboticsdatacompanies.com/)
- **Fact (M): Recent activity.** About 30 staff. The Stardust platform is focused on maritime, aerial and defense. Customers: US Air Force, NASA, Anduril, Saronic, Shield AI, Honda and others. Pivoting into robotics with a completed home-robotics trial at "a major Korean company" (May 2026). Added RLWRLD's DexBench to its Manifold policy-evaluation platform (Nov 9, 2026). — [Korea JoongAng Daily, May 27, 2026](https://www.koreajoongangdaily.com/business/bifrost-pitches-3-d-ai-training-platform-to-korean-manufacturers/12611683); [Bifrost blog](https://www.bifrost.ai/blog/synthetic-data-platforms-compared/); [roboticsdatacompanies.com](https://roboticsdatacompanies.com/)

### Inferences
- **Inference (M):** Making Omniverse free in May 2026, with Isaac Sim/Lab already Apache 2.0, collapses the "simulation engine license" as a revenue pool. NVIDIA's business is GPUs and DGX/cloud consumption, plus optional NVAIE support. Startups selling a generic sim engine face a $0 incumbent. Value shifts to sim-ready assets, environment/twin construction (Lightwheel, FS Studio), calibration and sim-to-real validation, scenario coverage and evaluation (Foretellix-style), and vertical workflows.
- **Inference (H):** Incumbents are converging on "NVIDIA inside": Siemens, Dassault, Synopsys/Ansys, PTC, Rockwell, Unity (USD Toolkit), Visual Components (FactoryLens), CARLA (Cosmos/NuRec) and AWS (Isaac on Batch) all announced Omniverse/Isaac integrations in 2026. Interoperability through OpenUSD is the default standard. Lock-in risk is moving from file formats to NVIDIA GPUs (MuJoCo Warp and Newton target NVIDIA hardware).
- **Inference (M):** Hyperscalers left first-party robotics simulation: AWS retired RoboMaker and Microsoft dropped AirSim/Project AirSim. They now resell NVIDIA blueprints as infrastructure, so cloud providers are channels, not competitors.

### Gaps
- Isaac Sim's licensing FAQ still requires NVAIE for redistribution, which conflicts with the Jul 2026 Omniverse change. Not resolved.
- No list prices found for: Siemens Process Simulate/Tecnomatix, DELMIA, Emulate3D, CoppeliaSim Pro, Intrinsic Flowstate, Duality commercial tiers, Parallel Domain, Bifrost, Applied Intuition, Foretellix, or Visual Components Premium OLP.
- No 2025–26 funding found for Duality, Parallel Domain or Bifrost; their latest rounds are 2021, 2022 and 2024.
- Not researched in depth: Unity, Epic and PTC segment revenue for robotics/industrial; Synopsys simulation revenue; Cosmos commercial licensing terms; DGX Cloud Omniverse pricing.

---

## Key Question 2: What do these vendors charge (per seat, enterprise, usage, GPU-hour)?

### Takeaway
Engines and frameworks for robot learning are now free: Isaac Sim/Lab, Omniverse (since May 2026), Newton, MuJoCo/MJX/Warp, Gazebo/Intrinsic Core, Webots, CARLA, Project AirSim. Paid seats cluster at about $2K–$18K: Unreal $1,850/seat/yr, RoboDK $3,995 perpetual, Unity Industry $4,950/seat/yr, Visual Components Premium Simulation €13,000/yr, RoboDK Calibration $17,995. Enterprise PLM/manufacturing suites (Siemens, Dassault, Rockwell) and AV/defense sim (Applied Intuition, Parallel Domain) are quote-only, with reported seven-figure annual contracts at the high end.

### Cited Findings
- NVIDIA AI Enterprise (support and enterprise subscription): $4,500/GPU for 1 yr, $9,000 for 2 yr, $13,500 for 3 yr, $18,000 for 4–5 yr, or $22,500 perpetual with 5 years of support. EDU/Inception price is $1,125/GPU/yr. On cloud marketplaces: $1/GPU/hr plus instance cost, a free dev tier or BYOL, and private offers for 1–3 yr. (H) — [NVIDIA AI Enterprise pricing](https://docs.nvidia.com/ai-enterprise/planning-resource/licensing-guide/pricing/)
- Omniverse is free for development, production and redistribution as of May 2026; NVAIE is needed only for enterprise support. (H) — [Omniverse Licensing](https://docs.omniverse.nvidia.com/ov/latest/common/NVIDIA_Omniverse_License_Agreement.html)
- Omniverse Production Workstation AMI on AWS: $1.00/hr software fee across g6e sizes, plus EC2 cost. (H) — [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-pd4ppplgipati)
- Historical pricing: Omniverse moved from "per Named User" to "per GPU" pricing in Feb 2024 [OLDER THAN 12 MONTHS]. (H) — [NVIDIA forum, Feb 14, 2024](https://forums.developer.nvidia.com/t/updated-pricing-plans-for-omniverse-enterprise/282857). A developer thread complained about "$25,000 for the nucleus server" (cited secondhand). (L) — [StorageReview](https://www.storagereview.com/news/nvidia-quietly-makes-omniverse-free-for-production-use)
- Isaac Sim/Isaac Lab: Apache 2.0, free for internal commercial R&D, no seat limits. (H) — [Isaac Sim License FAQ](https://docs.isaacsim.omniverse.nvidia.com/latest/common/license-faq.html)
- MuJoCo, MuJoCo Warp, Newton: Apache 2.0 / Linux Foundation, free. (H) — [mujoco_warp](https://github.com/google-deepmind/mujoco_warp/); [Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-contribution-of-newton-by-disney-research-google-deepmind-and-nvidia-to-accelerate-open-robot-learning)
- Unity Industry: $4,950/yr per seat (annual plan). Floating and consumption pricing via sales. Simulation Pro requires an Industry license. (H) — [Unity Industry](https://unity.com/products/unity-industry)
- Unreal Engine: $1,850/seat/yr for non-runtime commercial use above $1M revenue, or a 5% royalty above $1M for runtime apps. (H) — [Unreal license](https://www.unrealengine.com/en-US/license)
- RoboDK: Professional $3,995 perpetual, then $1,500/yr maintenance after year 1; Calibration $17,995; Educational $145/yr. (H) — [RoboDK pricing](https://robodk.com/pricing)
- Visual Components: Premium Simulation €13,000/yr; Premium OLP sold separately at a higher, unstated price. The vendor says enterprise platforms are €20,000+/yr and cheaper alternatives €5,000–8,000/yr. (H for its own price, M for the benchmark claims) — [Visual Components blog, Aug 31, 2026](https://www.visualcomponents.com/de/blog/fertigungssimulation-worauf-du-2026-achten-solltest/)
- Webots: free (Apache-2.0); paid support CHF 500 or CHF 2,500/yr. (L; aggregator) — [PhysicalFleet](https://physicalfleet.io/physical-ai-simulation/webots)
- CoppeliaSim: EDU free; Pro and Lite quote-only. (M/L) — [Smashing Robotics](https://www.smashingrobotics.com/gazebo-vs-webots-vs-coppeliasim-compared/); [rfp.wiki](https://www.rfp.wiki/artificial-intelligence/robotics-ai-development-platforms/coppeliasim/intrinsic)
- Duality Falcon: free Share tier; EDU $20/mo (non-commercial); commercial tiers quote-only. (M) — [Bifrost comparison](https://www.bifrost.ai/blog/synthetic-data-platforms-compared/)
- Parallel Domain: "multiple customers with seven figure annual subscriptions" (2022). (H, stale) — [Parallel Domain](https://paralleldomain.com/resources/parallel-domain-raises-30-million-series-b-to-super-train-ai)
- Bifrost: annual subscription model (2024). (H, stale) — [TechCrunch](https://techcrunch.com/2024/10/30/bifrost-ai-raises-8m-for-its-3d-and-ai-data-generation-platform/)
- Project AirSim: MIT, free, with "no session limits, commercial use included." IAMAI sells services. (H) — [IAMAI](https://iamaisim.com/)
- Intrinsic Core: Apache 2.0. Flowstate, advanced models and cloud are paid enterprise services with no public price. (H/L) — [Intrinsic blog](https://www.intrinsic.ai/blog/posts/introducing-intrinsic-core); [rfp.wiki](https://www.rfp.wiki/artificial-intelligence/robotics-ai-development-platforms/coppeliasim/intrinsic)
- AWS: no simulator fee; customers pay for EC2 GPU, Batch and related services. RoboMaker ended Sep 10, 2025. (H) — [AWS guidance](https://docs.aws.amazon.com/solutions/physical-ai-for-robotics-on-aws/)
- FS Studio: tiered fixed-scope services (Pilot, Pilot Plus, Sim Core, Full Simulation); prices not public. (H) — [FS Studio](https://fsstudio.com/robotic-simulation-services/)

### Inferences
- **Inference (M):** For robot-learning simulation, the real cost is GPU compute (cloud GPU-hours or DGX), not licenses. NVAIE's $1/GPU-hr on marketplaces is a useful ceiling on what a "managed Isaac" software margin could charge per GPU-hour.
- **Inference (M):** Industrial OLP and virtual-commissioning tools (RoboDK, Visual Components, Emulate3D, Process Simulate) still hold per-seat pricing power because they tie to robot-controller post-processors, PLC emulation and CAD workflows, which NVIDIA does not provide.

### Gaps
- Siemens, Dassault, Rockwell, Applied Intuition, Foretellix and Synopsys/Ansys pricing were not found (quote-only).
- Cloud GPU-hour rates for Isaac Sim workloads (e.g., g6e or L40S on-demand prices) were not collected in this pass.

---

## Key Question 3: Who are the named customers in robotics, warehouse and manufacturing?

### Takeaway
Named customers concentrate in automotive (BMW, Mercedes-Benz, Hyundai, Toyota, Lucid, JLR, Honda, VW/Audi), electronics/semis (Foxconn, TSMC, Pegatron, Wistron, Samsung, SK hynix), logistics (KION/GXO, Schaeffler, Amazon Robotics) and humanoid makers (Figure, Agility, Boston Dynamics, 1X, AGIBOT, NEURA). Most are announced as NVIDIA Omniverse/Isaac users, often delivered through Siemens, Accenture or idealworks.

### Cited Findings
- **NVIDIA Isaac/Cosmos (humanoids, Mar 2026):** 1X, AGIBOT, Agility, Agile Robots, Boston Dynamics, Figure, Hexagon Robotics, Humanoid, Mentee, NEURA. GR00T N adopters: AGIBOT, Humanoid, LG Electronics, NEURA, Noble Machines. Skild AI and FieldAI use Cosmos and Isaac. (H) — [NVIDIA Newsroom, Mar 16, 2026](https://nvidianews.nvidia.com/news/nvidia-and-global-robotics-leaders-take-physical-ai-to-the-real-world)
- **KION Group + Accenture:** Omniverse warehouse twins to train autonomous forklifts for GXO. (H) — [NVIDIA Newsroom, Mar 16, 2026](https://nvidianews.nvidia.com/news/nvidia-and-global-robotics-leaders-take-physical-ai-to-the-real-world)
- **Samsung:** Lightwheel is calibrating Newton for Samsung's cable-handling assembly robots. (H) — same source.
- **Industrial software users (Mar 2026):** FANUC, HD Hyundai, Honda, JLR, KION, Mercedes-Benz, MediaTek, PepsiCo, Samsung, SK hynix and TSMC use NVIDIA-accelerated tools from Cadence, Dassault, PTC, Siemens and Synopsys. (H) — [NVIDIA Newsroom, Mar 16, 2026](https://nvidianews.nvidia.com/news/nvidia-and-global-industrial-software-giants-bring-design-engineering-and-manufacturing-into-the-ai-era)
- **Factory twins (Oct 2025) [OLDER THAN 12 MONTHS]:** Belden (Accenture Physical AI Orchestrator), Caterpillar, Foxconn (Houston), Lucid, Toyota (idealworks iw.sim, Georgetown), TSMC (Phoenix), Wistron (Fort Worth). Amazon Robotics, Agility, Figure and Skild AI use the "three-computer" architecture. (H) — [NVIDIA Newsroom, Oct 28, 2025](https://nvidianews.nvidia.com/news/nvidia-us-manufacturing-robotics-physical-ai)
- **Mega users (Mar 2025) [OLDER THAN 12 MONTHS]:** Schaeffler + Accenture (Agility Digit), Hyundai Motor Group (Atlas), Mercedes-Benz (Apptronik Apollo), Pegatron, Foxconn. GM also adopted Omniverse. (H) — [NVIDIA Newsroom, Mar 18, 2025](https://nvidianews.nvidia.com/news/nvidia-omniverse-physical-ai-operating-system-expands-to-more-industries-and-partners)
- **BMW, Mercedes-Benz, Schaeffler, Maserati:** plant twins on Omniverse with Siemens and Ansys apps (Jun 2025) [OLDER THAN 12 MONTHS]. (H) — [NVIDIA Newsroom, Jun 11, 2025](https://nvidianews.nvidia.com/news/nvidia-builds-worlds-first-industrial-ai-cloud-to-advance-european-manufacturing)
- **Foxconn:** Fii Digital Twin built on OpenUSD, Siemens and Omniverse; uses Isaac Sim, Isaac Lab, GR00T-Mimic and Mega (May 2025) [OLDER THAN 12 MONTHS]. (H) — [NVIDIA Blog, May 18, 2025](https://blogs.nvidia.com/blog/omniverse-digital-twins-taiwan-manufacturers-physical-ai/)
- **LG Electronics:** CLOiD humanoid (GR00T) in its Tennessee factory (Dec 1, 2026). (M) — [NVIDIA Blog](https://blogs.nvidia.com/blog/america-safer-robots-grow-build-produce/)
- **Siemens Digital Twin Composer / partnership:** Foxconn, HD Hyundai, KION, PepsiCo. (H) — [NVIDIA Newsroom, Jan 6, 2026](https://nvidianews.nvidia.com/news/siemens-and-nvidia-expand-partnership-industrial-ai-operating-system)
- **Dassault DELMIA:** Volkswagen (Virtual Companions); Audi factory twin with Agile Robots humanoids (Oct 2026). (H) — [Dassault Q3 call](https://investor.3ds.com/static-files/836f5d88-e042-43be-a085-f099ca534316)
- **PTC Onshape → Isaac Sim:** FANUC America. (H) — [PTC](https://www.ptc.com/en/news/2026/ptc-announces-onshape-nvidia-isaac-sim-workflow)
- **Synopsys/Ansys:** ADI and Kawasaki Heavy Industries (robot benchmarks); Krones (bottling twins); Leonardo (AV sensors). (H/M) — [Synopsys PR, Mar 16, 2026](https://www.prnewswire.com/news-releases/synopsys-showcases-nvidia-partnership-impact-and-ecosystem-innovation-at-gtc-2026-302715123.html); [NVIDIA Newsroom](https://nvidianews.nvidia.com/news/nvidia-and-global-industrial-software-giants-bring-design-engineering-and-manufacturing-into-the-ai-era); [Ansys blog, Oct 21, 2026](https://ansys.synopsys.com/blog/synopsys-advances-physical-ai)
- **Unity:** KITECH, Medtronic, TIER IV, Seiko Epson, SpiraTec, SEW-EURODRIVE. (H) — [Unity robotics](https://unity.com/solutions/robotics)
- **Rockwell Emulate3D:** ATC Automation & Robotics, RidgeTech, Pearson Packaging, and an unnamed logistics company. (H) — [NVIDIA case study](https://www.nvidia.com/en-us/case-studies/rockwell-automation/)
- **Intrinsic:** Foxconn (JV), FANUC (integration partner). (H) — [The Robot Report](https://www.therobotreport.com/intrinsic-is-joining-google-to-advance-physical-ai-in-robotics/); [Intrinsic](https://www.intrinsic.ai/blog/posts/accelerating-physical-ai-fanuc-integrates-with-intrinsic-and-flowstate)
- **Applied Intuition:** 18 of the top 20 automotive OEMs (Sacra estimate, L). Named: TRATON, Komatsu, Stellantis, HII, Honda, US DoD CDAO. (M) — [Sacra](https://sacra.com/research/applied-intuition-at-830m-year/); [TechTimes](https://www.techtimes.com/articles/330520/20261112/applied-intuition-valuation-could-double-30-billion-though-2026-revenue-target-rises-just-19.htm)
- **Duality:** P&G, Honeywell, NASA-JPL, DARPA, KEF Robotics, US Army XM30. (M) — [Unreal spotlight](https://www.unrealengine.com/spotlights/ue5-is-becoming-the-platform-of-choice-for-robotics-simulation); [Bifrost comparison](https://www.bifrost.ai/blog/synthetic-data-platforms-compared/)
- **Bifrost:** US Air Force, NASA, Anduril, Seadronix, Honda, Saronic, Shield AI. (M) — [Korea JoongAng Daily](https://www.koreajoongangdaily.com/business/bifrost-pitches-3-d-ai-training-platform-to-korean-manufacturers/12611683); [Bifrost](https://www.bifrost.ai/blog/synthetic-data-platforms-compared/)
- **FS Studio:** LimX (TRON 1), Oversonic Robotics. (H) — [FS Studio](https://fsstudio.com/robotic-simulation-services/)

### Inferences
- **Inference (M):** Most "customers" are announced at NVIDIA events as ecosystem endorsements. Paid depth (seats, spend, production status) is rarely disclosed, so treat these as adoption or pilot signals, not revenue.
- **Inference (M):** Delivery runs through integrators and channels (Accenture, Siemens, idealworks, Wandelbots, Lightwheel, FS Studio). That suggests a services/asset layer is where much of the paid work happens for warehouse and factory twins.

### Gaps
- Amazon's own use of simulation was not detailed beyond "Amazon Robotics" in NVIDIA's Oct 2025 release.
- No customer contract values found for any vendor.

---

## Key Question 4: What gaps do users complain about?

### Takeaway
The most common complaints are: (1) setup and learning-curve complexity (USD, Kit, ROS, Linux/WSL); (2) asset and robot import pain (URDF importers, collision geometry, joint tuning by trial and error); (3) stability and API churn across versions; (4) GPU/VRAM requirements and multi-GPU memory issues; (5) the sim-to-real gap. Vendors' own 2026 launches implicitly confirm these: Unity says every team "had to rebuild the robot by hand," and Lightwheel and Newton are working on calibration and SimReady assets.

### Cited Findings
- "It is frustrating bouncing between Isaacsim 4.2 and 4.5." Users asked for ROS 2 Jazzy, a URDF importer that preserves collision geometry, and MoveIt integration. NVIDIA promised these for Isaac Sim 5.0 (Jun 2025) [OLDER THAN 12 MONTHS]. (H, user forum) — [NVIDIA forum 2025 feedback thread](https://forums.developer.nvidia.com/t/2025-feedback-request-from-isaac-sim-users/322175/44)
- **Opinion (M), same thread:** "stability has always been an issue in Isaac sim. I have a ridiculous amount of crashes." The ecosystem asks users to "learn python, USD, the Isaac API... KIT, then ROS, linux and that is before you have spawned a cube." Another user complained about an API "that changes every 6 months." — [NVIDIA forum](https://forums.developer.nvidia.com/t/2025-feedback-request-from-isaac-sim-users/322175/44)
- **Opinion (M), May 2025 [OLDER THAN 12 MONTHS]:** URDF import gives no GUI error on failure. Stiffness and damping defaults are "never correct," so users set them by trial and error. Asset import can block the app "up to 15 minutes." Users report crashes from illegal memory accesses. — [NVIDIA forum](https://forums.developer.nvidia.com/t/various-points-of-feedback-from-my-experience-using-isaacsim-over-the-last-few-months/333138)
- **GPU/VRAM:** Isaac Sim 4.5 would not run on a 6 GB RTX 4050 laptop; NVIDIA confirmed the 8 GB VRAM minimum (Feb 2025) [OLDER THAN 12 MONTHS]. (H) — [NVIDIA forum](https://forums.developer.nvidia.com/t/2025-feedback-request-from-isaac-sim-users/322175). Multi-GPU Isaac Lab training with TiledCamera puts about 6 GB extra on GPU 0, which caps environment count (Sep 2025) [OLDER THAN 12 MONTHS]. (H) — [GitHub issue #213](https://github.com/isaac-sim/IsaacSim/issues/213)
- **Older complaints (2023) [OLDER THAN 12 MONTHS]:** memory leaks, custom ROS messages being "a nightmare," Replicator synthetic data "at least 10x slower than in other platforms," and API breakage. (M) — [NVIDIA forum 2024 feedback](https://forums.developer.nvidia.com/t/2024-feedback-request-from-isaac-sim-users/267919)
- **Opinion (L), Dec 2023 [OLDER THAN 12 MONTHS]:** "It's almost as if you need a PhD to use robot simulators!" Isaac Sim is "too complicated to learn"; Gazebo has "terrible official documentation" and no vectorization; CARLA needs about 8 GB VRAM and cannot run faster than real time. — [LinkedIn review](https://www.linkedin.com/posts/godwyllaikins_simulators-for-robot-learning-my-mini-review-activity-7146615802941640704-T54p)
- **Opinion (L), Oct 2026:** Isaac Sim has "a steep learning curve" requiring USD and Omniverse concepts. — [Vitalify blog](https://www.vitalify.asia/en/blog/isaac-sim-vs-unity-ml-agents)
- **Vendor admission (H):** Unity says that across robotics customers "the robot's physical description had to be rebuilt by hand, sensors had to be written from scratch, and integrations with open standards like ROS had to be built and maintained." — [Unity blog, Sep 22, 2026](https://unity.com/blog/unity-simulation-pro-early-access)
- **Vendor admission (H):** PTC says the CAD-to-sim handoff is "slow and manual, forcing teams to recreate joints, actuators, and other physical details." — [PTC PR, Mar 17, 2026](https://www.ptc.com/en/news/2026/ptc-announces-onshape-nvidia-isaac-sim-workflow)
- **Sim-to-real:** AWS says the "sim-to-real gap" "can significantly impact performance, safety, reliability" and recommends a dual simulation plus real-world retraining loop. (H) — [AWS blog, Apr 15, 2026](https://aws.amazon.com/blogs/industries/accelerating-physical-ai-with-aws-and-nvidia-building-production-ready-applications-with-simulation-and-real-world-learning/). MuJoCo 4 added `mujoco.sysid` and Playground 1.0 explicitly for sim-to-real. — [MuJoCo discussion](https://github.com/google-deepmind/mujoco/discussions/3773)
- **Scale limits in industrial tools:** Emulate3D "inevitably runs into performance caps running on a single workstation." Factory Test was built to distribute simulation. (M) — [Machine Design, Nov 19, 2026](https://www.machinedesign.com/cad-cam-software/news/55420248/rockwell-automation-rockwell-integrates-emulate3d-virtual-twin-software-with-nvidia-omniverse)
- **Environment creation:** Epic says RealityScan is aimed at "eliminating the environment creation bottleneck." (M, vendor) — [Unreal spotlight](https://www.unrealengine.com/spotlights/ue5-is-becoming-the-platform-of-choice-for-robotics-simulation). CARLA's Digital Twin Tool is still a preview and needs an extra content pack of about 18 GB. (H) — [CARLA 1.0](https://carla.org/2026/11/17/release-1.0/)
- **Vendor lock-in / hardware:** MuJoCo Warp "requires an NVIDIA GPU for fast simulation." (H) — [mujoco_warp](https://github.com/google-deepmind/mujoco_warp/). Previously, Omniverse production licensing cost $4,500/GPU/yr (now removed). (H) — [StorageReview](https://www.storagereview.com/news/nvidia-quietly-makes-omniverse-free-for-production-use)
- **Project risk / abandonment:** AWS RoboMaker and Microsoft Project AirSim were both discontinued (2025). (H) — [The Robot Report](https://www.therobotreport.com/aws-robomaker-shuts-down-after-failing-to-gain-traction/); [IAMAI](https://iamaisim.com/). Webots went about 22 months between releases. (L) — [PhysicalFleet](https://physicalfleet.io/physical-ai-simulation/webots)

### Inferences
- **Inference (M):** The most monetizable pains are not physics. They are robot/asset onboarding (URDF/CAD → tuned sim model), environment construction from scans, and calibration/validation evidence. Both vendor launches (Unity Simulation Pro, PTC Onshape link, Lightwheel/SimReady, mujoco.sysid) and services firms (FS Studio, IAMAI) are aimed at these.
- **Inference (L):** Platform abandonment by AWS and Microsoft makes buyers wary of building on non-core vendor products. That favors open-source plus services models.

### Gaps
- Few 2026-dated user complaint threads were captured; most forum evidence is from 2023–2025. A fresh pass on Reddit r/robotics and the Isaac Sim 5.x/6.0 forums would strengthen this.
- No complaints were gathered about Siemens Process Simulate, DELMIA or Visual Components (e.g., G2 reviews).

---

## Key Question 5: Revenue and funding signals

### Takeaway
Big-company numbers are large but rarely isolate robotics simulation. NVIDIA says "physical AI" revenue will exceed $25B in FY2027, but that is a company statement, not a segment. Siemens DI software is €7.2B, and Dassault Industrial Innovation is about €3B/yr. Among AV/robotics sim startups, Applied Intuition stands out ($15B valuation, in talks at about $30B, about $560M FY26 revenue target). Duality, Parallel Domain and Bifrost show no new rounds since 2021–2024. Foretellix ($135M raised) cut staff and is near break-even.

### Cited Findings
- **NVIDIA Q3 FY2027 (quarter ended Oct 25, 2026):** revenue $115.8B, +103% YoY. Data Center $107.6B. Edge Computing (PCs, gaming, workstations, automotive, robotics) $8.2B, +42% YoY. Q4 guidance $130B ±3%. (H) — [NVIDIA press release, Nov 17, 2026](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/)
- **From the Q3 call (interim CEO Kress):** "Physical AI revenue nearly tripled year-over-year in Q3 and is now on track to exceed $25 billion for the full year." (H for the statement) — [NVDA Q3 FY27 transcript](https://exa.ai/library/organization/k21t0xmvy7z/earnings/ysljkbtkf6s/transcript)
- **Caveat (M):** Physical AI is not a reported segment. There is no definition, no prior-year base and no quarterly dollar figure, and it overlaps Data Center and Edge Computing. NVIDIA no longer reports a separate Automotive line. — [CtrlTechDaily, Nov 23, 2026](https://www.ctrltechdaily.com/nvidia-physical-ai-revenue-q3-fy2027-disclosed/); [MEKAWIRE, Nov 18, 2026](https://mekawire.com/news/nvidia-q3-fy2027-revenue-115-8bn-edge-computing-robotics-auto-8-2bn-up-42-percent-first-quarter-under-kress-20261118)
- **[Removed]** An unverified claim about an NVIDIA leadership change was removed from this published copy. Sources conflicted and it is not material to this research.
- **Siemens FY2026:**
  - DI software revenue €7.2B (+13% comparable); ARR €6.1B (+12%); about 5% of DI software revenue is AI-attributable.
  - Digital business €10.9B (+16%), with a target to double by FY2030.
  - Altair met its FY26 revenue targets.

  (H) — [Siemens PR](https://press.siemens.com/global/en/pressrelease/outstanding-fiscal-2026-performance-industrial-ai-drive-future-growth); [Siemens call transcript](https://www.investing.com/news/transcripts/earnings-call-transcript-siemens-lifts-outlook-after-strong-q4-2026-growth-93CH-5020564)
- **Dassault:**
  - Q3 2026 revenue €1.55B; Industrial Innovation €753M (+5%).
  - YTD Industrial Innovation €2.27B (54% of software).
  - FY26 guidance €6.40–6.46B.

  (H) — [Dassault Q3 PR](https://investor.3ds.com/news-releases/news-release-details/dassault-systemes-strong-q3-performance-improved-fy26-objectives/)
- **Applied Intuition:**
  - $15B valuation (Jun 2025) [OLDER THAN 12 MONTHS]. (H) — [Applied Intuition](https://www.appliedintuition.com/blog/series-f)
  - Talks at about $30B / $1.5B+ (Nov 2026), FY26 revenue target above $560M. (M; Bloomberg via secondary) — [Investing.com](https://www.investing.com/news/stock-market-news/applied-intuition-in-talks-to-raise-15b-at-30b-valuation-bloomberg-reports-5019616)
  - Sacra estimates $830M ARR for 2025. (L, conflicting metric) — [Sacra](https://sacra.com/research/applied-intuition-at-830m-year/)
- **Foretellix:** $135M raised; 18% layoff (Jan 2026). (H) — [Ctech](https://www.calcalistech.com/ctechnews/article/hjjj7b6vzx). Fundraising and near break-even (Nov 2026). (M) — [Mr. 6](https://www.mr6.foundation/found/foretellix-chip-testing-for-driverless-cars)
- **Duality AI:** about $15.1M total; Series A $12M (Dec 2021) [OLDER THAN 12 MONTHS]. No later round found. (M) — [Dealroom](https://app.dealroom.co/companies/duality); [PitchBook](https://pitchbook.com/profiles/company/303050-08)
- **Parallel Domain:** $30M Series B (Nov 2022) [OLDER THAN 12 MONTHS]. No later round found. (H, stale) — [Parallel Domain](https://paralleldomain.com/resources/parallel-domain-raises-30-million-series-b-to-super-train-ai)
- **Bifrost:** $8M Series A (Oct 2024) [OLDER THAN 12 MONTHS]; $13.7M total per TechCrunch vs $9.7M per PitchBook. About 30 employees. (H/M) — [TechCrunch](https://techcrunch.com/2024/10/30/bifrost-ai-raises-8m-for-its-3d-and-ai-data-generation-platform/); [PitchBook](https://pitchbook.com/profiles/company/436177-00)
- **Unity, Epic, PTC, Rockwell, Synopsys:** robotics/sim-specific revenue not found.

### Inferences
- **Inference (M):** Capital is flowing to vertically integrated "physical AI platforms" that own deployment, such as Applied Intuition with Vehicle OS, autonomy and defense, rather than to pure synthetic-data or simulation tooling. Pure-play sim startups (Duality, Parallel Domain, Bifrost, Foretellix) show flat funding, layoffs or pivots in 2025–26. That fits pressure from free NVIDIA tooling.
- **Inference (L):** NVIDIA's $25B "physical AI" figure is mostly GPU and systems revenue (training/simulation compute plus Jetson/DRIVE), not simulation software. It signals the size of compute budgets, not software budgets.

### Gaps
- No disclosed revenue for any robotics-specific simulation product line at Siemens, Dassault, Unity, Epic, PTC or Rockwell.
- No current-year (2026) funding data found for Duality, Parallel Domain or Bifrost. Absence of evidence is not proof that no round happened.
