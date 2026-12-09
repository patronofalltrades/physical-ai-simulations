/**
 * Content from the Research Atlas base (ChatGPT deep-research report,
 * "Robotics_Simulation_Market.md", cutoff 2026-12-08), merged with the
 * Claude report in this repo (docs/report/robotics-simulation-market-report.md).
 *
 * Coverage marks which loaded report contains each item. Every arXiv ID and
 * key link here was re-checked on 2026-12-09.
 */
import type { ApproachItem, ClaimItem, Offer, Player, StackLayer } from './types';

const BOTH = { claude: true, chatgpt: true };
const GPT = { claude: false, chatgpt: true };
const CLAUDE = { claude: true, chatgpt: false };

export const REPORT_LINKS = {
  claude: 'library/docs/report/robotics-simulation-market-report/',
  library: 'library/',
  repo: 'https://github.com/patronofalltrades/physical-ai-simulations',
};

export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'hardware', name: 'Hardware & Sensors (OEM)', shortName: '1. Hardware & Sensors', valueScore: 82,
    owner: 'Robot OEM + hardware engineering',
    crossesBoundary: 'Geometry, joints, mass, actuator dynamics, sensor placement, collision and timing.',
    valueAccrual: 'OEM holds privileged calibration data; an evaluator can own behavioural tests if commands and telemetry are exposed.',
    evidence: 'Fact', confidence: 'High', sourceUrl: 'https://developer.nvidia.com/newton-physics', sourceLabel: 'NVIDIA Newton / SimReady', coverage: BOTH,
  },
  {
    id: 'middleware', name: 'Middleware / ROS 2 / VDA 5050', shortName: '2. Middleware (ROS 2)', valueScore: 54,
    owner: 'Autonomy / fleet vendor',
    crossesBoundary: 'ROS 2 sensor/command interfaces or vendor SDK. VDA 5050 v3 covers fleet control but not internal planners.',
    valueAccrual: 'An adapter to the actual release under test is worth more than a visually faithful animated proxy.',
    evidence: 'Fact', confidence: 'High', sourceUrl: 'https://www.vda.de/en/press/press-releases/2026/260421_PM_VDA_5050_EN', sourceLabel: 'VDA 5050 v3 (Apr 2026)',
    coverage: { claude: true, chatgpt: true, note: 'Claude covers ROS 2 as a commons; VDA 5050 v3 appears only in the ChatGPT report.' },
  },
  {
    id: 'simulation', name: 'Simulation & Physics Engine', shortName: '3. Simulation Engine', valueScore: 76, highlighted: true,
    owner: 'Simulator team / open community',
    crossesBoundary: 'Closed-loop actions → observations + virtual time; trajectories, labels and failure traces.',
    valueAccrual: 'Commoditising at the solver layer (MuJoCo, Isaac, Gazebo; Omniverse free for production since May 2026). Value shifts to calibrated site twins and regression workflows.',
    evidence: 'Judgment', confidence: 'Med', sourceUrl: 'https://docs.omniverse.nvidia.com/ov/latest/common/NVIDIA_Omniverse_License_Agreement.html', sourceLabel: 'Omniverse licensing', coverage: BOTH,
  },
  {
    id: 'world-models', name: 'World Models (Cosmos / Genie 4)', shortName: '4. World Models', valueScore: 68,
    owner: 'Foundation model labs (NVIDIA, Google DeepMind)',
    crossesBoundary: 'Action-conditioned visual rollouts, external simulator state conditioning, appearance augmentation.',
    valueAccrual: 'Strong for scenario discovery and visual variation; unvalidated for absolute failure probabilities without physical ground truth.',
    evidence: 'Fact', confidence: 'High', sourceUrl: 'https://arxiv.org/abs/2611.06627', sourceLabel: 'Interactive Cosmos (Nov 2026)', coverage: BOTH,
  },
  {
    id: 'data', name: 'Data & Synthetic Pipelines', shortName: '5. Data & Synthetic', valueScore: 71,
    owner: 'Data team / model lab',
    crossesBoundary: 'Teleop and field episodes, synchronised action labels, hard negatives, augmented demonstrations.',
    valueAccrual: 'Data rights, synchronised action labels, hard negatives and reusable interventions. Labs pay for real data ($28–1,200 per teleop hour) far more readily than for sim licences.',
    evidence: 'Fact', confidence: 'High', sourceUrl: 'https://arxiv.org/abs/2402.10329', sourceLabel: 'UMI / DreamZero', coverage: BOTH,
  },
  {
    id: 'eval', name: 'Eval & Release Gate', shortName: '6. Eval & Release Gate', valueScore: 88,
    owner: 'Evaluator / integrator / plant sign-off',
    crossesBoundary: 'Seeded episodes, metrics, version IDs, false-pass rates and go/hold/retest release recommendations.',
    valueAccrual: 'Highest wedge potential: buyers value a traceable "test on site" or "hold release" decision tied to acceptance budgets. Both reports reach this conclusion independently.',
    evidence: 'Judgment', confidence: 'Med', sourceUrl: 'https://arxiv.org/abs/2604.09860', sourceLabel: 'RoboLab (Apr 2026)', coverage: BOTH,
  },
  {
    id: 'fleet', name: 'Fleet Ops & Telemetry', shortName: '7. Fleet Ops & Telemetry', valueScore: 85,
    owner: 'Plant operations / fleet orchestrator',
    crossesBoundary: 'Interventions, incident tickets, P95 mission times and operating logs returning from deployment.',
    valueAccrual: 'A permissioned library of field failures linked to tests, outcomes and customer decisions creates a durable moat. The deployment → sim return path is the least built today.',
    evidence: 'Fact', confidence: 'High', sourceUrl: 'https://www.inorbit.ai/operations', sourceLabel: 'InOrbit Operations', coverage: BOTH,
  },
];

export const COMPETITIVE_CLAIMS: ClaimItem[] = [
  {
    id: 'comp-1', title: 'Incumbents already span mixed-fleet sim and independent benchmarks',
    text: 'Idealworks emulates mixed fleets in customer sites (iw.sim), InOrbit runs matched sim/real missions, Bifrost runs policy benchmarks (Manifold, $6/GPU-hr), and Robocurve raised $10M for independent physical evaluation.',
    evidence: 'Fact', confidence: 'High', sourceUrl: 'https://robocurve.org/blog/seed-raise/', sourceLabel: 'Robocurve seed (Sep 2026)',
    coverage: { claude: true, chatgpt: true, note: 'Claude covers Bifrost and Robocurve; Idealworks and InOrbit appear only in the ChatGPT report.' },
  },
  {
    id: 'comp-2', title: 'The cheapest competitor is the current FAT/SAT spreadsheet',
    text: 'If the OEM fleet simulator plus one field engineer already predicts failures and produces acceptable evidence, a standalone sim product has little value for that plant. AMR vendor simulators are bundled free into pre-sales.',
    evidence: 'Judgment', confidence: 'Med', sourceUrl: 'https://assets.omron.eu/downloads/latest/manual/en/md-series_platform_users_manual_en.pdf?v=2#page=73', sourceLabel: 'OMRON Fleet Simulator manual', coverage: BOTH,
  },
  {
    id: 'comp-3', title: 'The engine is free; the evidence is not',
    text: 'NVIDIA made Omniverse free for production in May 2026 and Isaac Sim/Lab are Apache 2.0. Selling simulation outputs and reports needs no NVIDIA licence, which favours an evidence business over a seat business.',
    evidence: 'Fact', confidence: 'High', sourceUrl: 'https://docs.isaacsim.omniverse.nvidia.com/latest/common/license-faq.html', sourceLabel: 'Isaac Sim licence FAQ',
    coverage: { claude: true, chatgpt: true, note: 'Both reports note free tooling; the licensing detail is from the Claude report.' },
  },
  {
    id: 'comp-4', title: 'Best-funded labs build sim and eval in-house',
    text: 'Tesla, Figure, Skild, Genesis AI, Boston Dynamics and Amazon treat simulation and evaluation as core IP. The third-party market is the long tail plus buyers who need neutrality.',
    evidence: 'Judgment', confidence: 'Med', sourceUrl: 'https://techcrunch.com/2026/05/06/khosla-backed-robotics-startup-genesis-ai-has-gone-full-stack-demo-shows/', sourceLabel: 'TechCrunch (May 2026)', coverage: BOTH,
  },
];

export const ENGINE_SCORECARD = [
  { name: 'Isaac Sim / Lab / Newton', dynamics: 85, sensors: 95, gpu: 92, rosAmr: 72, setup: 42 },
  { name: 'MuJoCo / MJX / Warp', dynamics: 94, sensors: 55, gpu: 96, rosAmr: 45, setup: 75 },
  { name: 'Gazebo / ROS 2 / Nav2', dynamics: 68, sensors: 70, gpu: 35, rosAmr: 96, setup: 78 },
  { name: 'Genesis World', dynamics: 88, sensors: 74, gpu: 90, rosAmr: 40, setup: 60 },
  { name: 'ManiSkill3 / SAPIEN', dynamics: 78, sensors: 80, gpu: 95, rosAmr: 35, setup: 72 },
  { name: 'PyBullet / Drake', dynamics: 90, sensors: 45, gpu: 30, rosAmr: 50, setup: 82 },
  { name: 'Discrete-event / fleet', dynamics: 35, sensors: 20, gpu: 65, rosAmr: 88, setup: 85 },
];

export const APPROACHES: ApproachItem[] = [
  {
    id: 'app-1', name: 'Pure-sim RL + domain randomization',
    works: 'Strongest for constrained locomotion and low-level control (Rudin et al. ANYmal gait; Figure Helix 02 System 0 trained in 200,000+ parallel environments).',
    breaks: 'Out-of-range friction, actuator saturation, latency and reward exploitation. Locomotion transfer does not generalise to full manipulation.',
    test: 'Sweep measured parameter tails; compare gait or intervention rate on held-out hardware.',
    claudeVerdict: 'Production for bodies',
    sourceUrl: 'https://arxiv.org/abs/2109.11978', sourceLabel: 'Rudin et al. (2021) / Figure (2026)', evidence: 'Fact', confidence: 'High', coverage: BOTH,
  },
  {
    id: 'app-2', name: 'Sim pretraining + real co-training',
    works: 'Broad sim experience, then adaptation with real trajectories or a real-data loss during sim RL (RLinf-Co; NVIDIA/UT Austin recipe +38% average real gain).',
    breaks: 'Real data covers too few failure modes, or fine-tuning erases earlier capabilities. Gains level off once real data is plentiful.',
    test: 'Compare real-only, sim-only and mixed training on the same real holdout at equal data-collection budget.',
    claudeVerdict: 'Works when real data is scarce',
    sourceUrl: 'https://arxiv.org/abs/2602.12628', sourceLabel: 'RLinf-Co (Feb 2026)', evidence: 'Fact', confidence: 'Med', coverage: BOTH,
  },
  {
    id: 'app-3', name: 'Real-to-sim digital twins',
    works: 'RialTo adapted real demos via local twins; a 2026 intralogistics study lifted real AMR navigation from 65.3% to 91.7% (still 8.3pp behind the production stack). PolaRiS builds eval twins from a phone video in under an hour.',
    breaks: 'Calibration labour exceeds revisit savings, or the OEM controller is closed.',
    test: 'Blindly replay one historical field failure before accepting a twin for release gating.',
    claudeVerdict: 'Works for rigid tasks and planning; labour-bound',
    sourceUrl: 'https://arxiv.org/abs/2610.28432', sourceLabel: 'Industrial AMR study (Oct 2026)', evidence: 'Fact', confidence: 'High', coverage: BOTH,
  },
  {
    id: 'app-4', name: 'Generative world models',
    works: 'Appearance variants, hypothesis generation and action-conditioned short rollouts (Waymo + Genie 3; Cosmos with external state; Veo evaluator ranks Gemini Robotics checkpoints).',
    breaks: 'Visual quality ≠ downstream utility (WorldArena, MiraBench). Optimistic about success; unvalidated for absolute failure probabilities on new routes.',
    test: 'Action-swap test: change the command with a fixed initial observation and check the predicted sensor response.',
    claudeVerdict: 'Promising for augmentation and ranking; not contact physics',
    sourceUrl: 'https://arxiv.org/abs/2602.08971', sourceLabel: 'WorldArena (Feb 2026)', evidence: 'Fact', confidence: 'High', coverage: BOTH,
  },
  {
    id: 'app-5', name: 'Imitation learning + sim augmentation',
    works: 'DexMimicGen generated 21k demos from 60 human seeds; GR00T-Mimic made 780K trajectories in 11 hours; TwinScaler fits physical twins before multiplying trajectories.',
    breaks: 'Synthetic variations inherit seed-strategy flaws and omit recovery behaviours. Vendor gains lack independent replication.',
    test: 'Hold out a new object, partition by original seed, and benchmark against buying another block of real demos.',
    claudeVerdict: 'Useful; unproven in production',
    sourceUrl: 'https://arxiv.org/abs/2410.24185', sourceLabel: 'DexMimicGen (Oct 2024)', evidence: 'Fact', confidence: 'Med', coverage: BOTH,
  },
  {
    id: 'app-6', name: 'Simulation as eval / benchmark harness',
    works: 'Cheap regression and large scenario sweeps when calibrated (SIMPLER, MolmoSpaces r=0.96, PolaRiS r=0.98; mirrored simulators match their real setup at rank correlation 0.91).',
    breaks: 'Cross-team winner agreement drops to 73% (Playground). Correlation decays with new policy families (SIMPLER ~0.40 on 2026 VLAs). Correct ranking can coexist with optimistic pass rates.',
    test: 'Publish paired score deltas, absolute calibration error and false-pass counts by failure family.',
    claudeVerdict: 'Works as a filter: this is the wedge',
    sourceUrl: 'https://www.withplayground.ai/research/sim-to-real-gap', sourceLabel: 'Playground analysis (Nov 2026)', evidence: 'Fact', confidence: 'High', coverage: BOTH,
  },
];

/** ChatGPT-report papers. Coverage for Claude is computed from the Claude paper list. */
export const GPT_PAPERS = [
  { arxivId: '2610.28432', title: 'Physical AI for Intralogistics: Benchmarking the NVIDIA Sim-to-Real Ecosystem for Cosmos-Enhanced COMPASS Navigation on Industrial Mobile Robots', authors: 'Charbel Abi Hana, Rayan Zaitouni et al. (Idealworks, NVIDIA)', year: 2026, theme: 'Sim-to-Real', contribution: 'Pairs sim and real industrial AMR navigation tests; compares learned navigation with the production stack (91.7% vs 100%).', implication: 'Most directly applicable evidence for an AMR pilot; always benchmark against production.' },
  { arxivId: '2502.08844', title: 'MuJoCo Playground', authors: 'Kevin Zakka, Baruch Tabanpour et al.', year: 2025, theme: 'Sim Benchmarks', contribution: 'Packages accelerator simulation, rendering and training environments with physical transfer examples.', implication: 'Low-cost engine baseline for a team entering through validation.' },
  { arxivId: '2109.11978', title: 'Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning', authors: 'Nikita Rudin, David Hoeller et al.', year: 2021, theme: 'Sim-to-Real', contribution: 'Trains simulated quadrupeds in parallel and transfers walking policies to physical ANYmal.', implication: 'Strong evidence for sim when dynamics and control objectives are well defined.' },
  { arxivId: '1703.06907', title: 'Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World', authors: 'Josh Tobin, Rachel Fong et al.', year: 2017, theme: 'Sim-to-Real', contribution: 'Randomises visual properties so perception models trained in sim transfer to real images.', implication: 'Historical basis for testing variation before spending heavily on photorealism.' },
  { arxivId: '2511.04831', title: 'Isaac Lab: A GPU-Accelerated Simulation Framework for Multi-Modal Robot Learning', authors: 'NVIDIA, Mayank Mittal et al.', year: 2025, theme: 'Sim Benchmarks', contribution: 'GPU-accelerated framework for multimodal robot training, simulation and data workflows.', implication: 'Vendor-backed baseline against which to price a managed engineering service.' },
  { arxivId: '2611.41005', title: 'TwinScaler: Scaling Up Real-world Robot Demonstrations via Automated Digital Twin Reconstruction, Identification, and Simulation', authors: 'Wenbo Wang, Fangyun Wei et al.', year: 2026, theme: 'Real-to-Sim Twins', contribution: 'Fits reconstructed geometry and physical parameters to real demos and synthesises trajectories.', implication: 'Test whether automated reconstruction actually cuts engineer-hours on a second site.' },
  { arxivId: '2612.04911', title: 'SimWorld as Policy: Reconstructed Worlds for Execution-Time Action Evaluation', authors: 'Libo Long, Rui Hu et al.', year: 2026, theme: 'Real-to-Sim Twins', contribution: 'Reconstructs a scene from RGB-D and scores candidate actions before executing a short prefix.', implication: 'Promising inference-time sim; seek replication before selling a release guarantee.' },
  { arxivId: '2403.03949', title: 'Reconciling Reality through Simulation: A Real-to-Sim-to-Real Approach (RialTo)', authors: 'Marcel Torne, Anthony Simeonov et al.', year: 2024, theme: 'Real-to-Sim Twins', contribution: 'Builds local twins and uses RL to improve imitation policies under real disturbances.', implication: 'Customer-specific settings make small simulated tasks commercially relevant.' },
  { arxivId: '2411.11839', title: 'RoboGSim: A Real2Sim2Real Robotic Gaussian Splatting Simulator', authors: 'Xinhai Li, Jialin Li et al.', year: 2024, theme: 'Real-to-Sim Twins', contribution: 'Combines Gaussian-splat reconstruction with a physics engine to vary views and objects.', implication: 'Shows which extra physics modelling steps a visually convincing scan still needs.' },
  { arxivId: '2410.07408', title: 'Automated Creation of Digital Cousins for Robust Policy Learning', authors: 'Tianyuan Dai, Josiah Wong et al.', year: 2024, theme: 'Real-to-Sim Twins', contribution: 'Generates scenes with similar geometric and semantic affordances and tests transfer to originals.', implication: 'A library of equivalent fixtures may cost less than exact replicas for training.' },
  { arxivId: '2609.26292', title: 'RoboTwin-Phys: Do WAMs and VLAs Understand the Physical World?', authors: 'Jiaqi Zhang, Feng Ye et al.', year: 2026, theme: 'Sim Benchmarks', contribution: 'Varies 13 physical attributes; robustness degrades under physical variation despite visual robustness.', implication: 'Include payload, friction and dynamics in acceptance packs even when visual tests pass.' },
  { arxivId: '2604.09860', title: 'RoboLab: A High-Fidelity Simulation Benchmark for Analysis of Task Generalist Policies', authors: 'Jenai Xuning Yang, Rishit Dagli et al. (NVIDIA)', year: 2026, theme: 'Sim Benchmarks', contribution: 'Evolving scenes and competency-specific perturbations to probe generalist policies (RSS 2026).', implication: 'Eval reports can diagnose whether a release failed on perception, procedure or spatial logic.' },
  { arxivId: '2603.04356', title: 'RoboCasa365: A Large-Scale Simulation Framework for Training and Benchmarking Generalist Robots', authors: 'Soroush Nasiriany, Sepehr Nasiriany et al.', year: 2026, theme: 'Sim Benchmarks', contribution: '365 tasks across 2,500 simulated kitchens with human and synthetic demos.', implication: 'Large public suites reduce the resale value of generic task coverage.' },
  { arxivId: '2506.18088', title: 'RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain Randomization', authors: 'Tianxing Chen, Zanxin Chen et al.', year: 2025, theme: 'Sim Benchmarks', contribution: 'Generates bimanual demos and varies clutter, light, background, table height and language.', implication: 'Public baseline and competitor to generic synthetic task libraries.' },
  { arxivId: '2410.00425', title: 'ManiSkill3: GPU Parallelized Robotics Simulation and Rendering', authors: 'Stone Tao, Fanbo Xiang et al.', year: 2024, theme: 'Sim Benchmarks', contribution: 'Batches physics and rendering with heterogeneous environments.', implication: 'Rebenchmark throughput with real camera resolution, policy inference and logging.' },
  { arxivId: '2602.11337', title: 'MolmoSpaces: A Large-Scale Open Ecosystem for Robot Navigation and Manipulation', authors: 'Yejin Kim, Wilbert Pumacay et al.', year: 2026, theme: 'Policy Evaluation', contribution: 'Multi-simulator assets and 8 benchmark tasks; reports Pearson 0.96 / Spearman 0.98 in its own study.', implication: 'Use its assets, but treat its transfer correlation as a hypothesis on any new embodiment.' },
  { arxivId: '2405.05941', title: 'Evaluating Real-World Robot Manipulation Policies in Simulation (SIMPLER)', authors: 'Xuanlin Li, Kyle Hsu et al.', year: 2024, theme: 'Policy Evaluation', contribution: 'Matches simulated observations and controls to real manipulation setups to compare rankings.', implication: 'Template for testing whether a local simulator preserves a release ranking.' },
  { arxivId: '2506.18123', title: 'RoboArena: Distributed Real-World Evaluation of Generalist Robot Policies', authors: 'Pranav Atreya, Karl Pertsch et al.', year: 2025, theme: 'Policy Evaluation', contribution: 'Distributes double-blind paired policy evaluations across real robots, settings and evaluators.', implication: 'A physical comparison network is an alternative to building every benchmark rig in-house.' },
  { arxivId: '2505.19017', title: 'WorldEval: World Model as Real-World Robot Policies Evaluator', authors: 'Yaxuan Li, Yichen Zhu et al.', year: 2025, theme: 'Policy Evaluation', contribution: 'Conditions a video model on robot actions and compares predicted rankings with hardware evals.', implication: 'Cheap screening only where action-following and calibration have been checked.' },
  { arxivId: '2611.06627', title: 'Interactive World Simulation with Cosmos for Physical AI', authors: 'NVIDIA, Anis Ahmad et al.', year: 2026, theme: 'World Models', contribution: 'Streams action-conditioned visual observations and supports rendering from an external simulator state.', implication: 'Keep a trusted physics backend while testing a learned sensor model.' },
  { arxivId: '2602.08971', title: 'WorldArena: A Unified Benchmark for Evaluating Perception and Functional Utility of Embodied World Models', authors: 'Yu Shang, Zhuohang Li et al.', year: 2026, theme: 'World Models', contribution: 'Compares perceptual quality with downstream utility as data engine, evaluator and planner.', implication: 'Require a task-utility metric in any world-model procurement.' },
  { arxivId: '2602.15922', title: 'World Action Models are Zero-shot Policies (DreamZero)', authors: 'Seonghyeon Ye, Yunhao Ge et al.', year: 2026, theme: 'World Models', contribution: 'Learns action and subsequent observations jointly; demonstrates closed-loop robot control.', implication: 'Models that predict futures can also control robots, creating demand for independent scoring.' },
  { arxivId: '2402.15391', title: 'Genie: Generative Interactive Environments', authors: 'Jake Bruce, Michael Dennis et al.', year: 2024, theme: 'World Models', contribution: 'Learns interactive environments and latent actions from unlabeled videos.', implication: 'Explains why scene generation scales faster than validating robot-specific action semantics.' },
  { arxivId: '2410.24185', title: 'DexMimicGen: Automated Data Generation for Bimanual Dexterous Manipulation', authors: 'Zhenyu Jiang, Yuqi Xie et al.', year: 2024, theme: 'Synthetic Data', contribution: 'Builds 21,000 synthetic bimanual demos from 60 human originals and tests real can sorting.', implication: 'Estimate the marginal value of expanding a seed set before funding more teleop shifts.' },
  { arxivId: '2310.17596', title: 'MimicGen: A Data Generation System for Scalable Robot Learning', authors: 'Ajay Mandlekar, Soroush Nasiriany et al.', year: 2023, theme: 'Synthetic Data', contribution: 'Adapts ~200 source demonstrations into >50,000 simulated ones across 18 tasks.', implication: 'Reference workflow for turning a small paid seed collection into varied training data.' },
  { arxivId: '2403.12945', title: 'DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset', authors: 'Alexander Khazatsky, Karl Pertsch et al.', year: 2024, theme: 'Synthetic Data', contribution: '350 interaction hours (76k trajectories) across 564 scenes with 50 collectors over a year.', implication: 'Make collection yield, staffing and site variation explicit in real-data cost estimates.' },
  { arxivId: '2402.10329', title: 'Universal Manipulation Interface (UMI): In-The-Wild Robot Teaching Without In-The-Wild Robots', authors: 'Cheng Chi, Zhenjia Xu et al.', year: 2024, theme: 'Synthetic Data', contribution: 'Handheld grippers, latency matching and relative actions to transfer human demos.', implication: 'A physical-data substitute for robot teleop when the task fits the gripper interface.' },
];

export const GPT_LEADERS = [
  { name: 'Sergey Levine', affiliation: 'Physical Intelligence; UC Berkeley', stance: 'Simulation is pragmatic today, but robots must learn from real interaction to keep improving; coauthored SIMPLER.', keyQuestion: 'Which data must be physical for a test result to transfer?', sourceUrl: 'https://people.eecs.berkeley.edu/~svlevine/', sourceLabel: 'Berkeley lab / SIMPLER', shiftingView: 'Coauthored the SIMPLER eval harness while keeping real-world data primacy.' },
  { name: 'Rodney Brooks', affiliation: 'CTO, Robust.AI', stance: 'A team that builds both the simulated world and the intelligence can inadvertently construct a world that rewards its own assumptions.', keyQuestion: 'How do you let physical reality expose missing edge cases?', sourceUrl: 'https://archive.computerhistory.org/resources/access/text/2023/08/102792870-05-01-acc.pdf#page=12', sourceLabel: 'CHM oral history' },
  { name: 'Charbel Abi Hana', affiliation: 'Idealworks AMR research', stance: 'Benchmarks learned navigation directly against a production stack on real industrial mobile robots.', keyQuestion: 'Where does production navigation still beat learned sim-to-real stacks?', sourceUrl: 'https://arxiv.org/abs/2610.28432', sourceLabel: 'AMR paper (Oct 2026)' },
  { name: 'Pranav Atreya', affiliation: 'UC Berkeley / RoboArena', stance: 'Distributed double-blind head-to-head real-robot trials reveal behaviour that centralised, fixed tests miss.', keyQuestion: 'How do you retain double-blind independence in a paid engagement?', sourceUrl: 'https://robo-arena.github.io/', sourceLabel: 'RoboArena project' },
  { name: 'Jenai Xuning Yang', affiliation: 'NVIDIA (RoboLab)', stance: 'Varies scenes and task competencies systematically in simulation to diagnose what a policy actually generalises to.', keyQuestion: 'Which perturbations predict failure on another embodiment?', sourceUrl: 'https://arxiv.org/abs/2604.09860', sourceLabel: 'RoboLab (2026)' },
  { name: 'Zhou Xian & Théophile Gervet', affiliation: 'Genesis AI founders', stance: 'Vertically integrates simulation, data capture, foundation model and dexterous hand.', keyQuestion: 'Can a horizontal vendor own the most valuable training loop?', sourceUrl: 'https://www.genesis.ai/news/press-release-gene-265', sourceLabel: 'GENE-26.5 release', shiftingView: 'From open multiphysics research to a $500M vertically integrated robot stack.' },
  { name: 'Vivek Jaiswal', affiliation: 'Trekion co-founder & CEO', stance: 'Calibrating reconstructed site and object assets against how they actually move and behave is essential for robot-ready simulation.', keyQuestion: 'What proportion of a facility engagement is reusable across sites?', sourceUrl: 'https://trekion.ai/about', sourceLabel: 'Trekion About' },
  { name: 'Florian Pestoni', affiliation: 'InOrbit founder & CEO', stance: 'Fleet orchestration and observing missions across simulated and real environments improves operating decisions.', keyQuestion: 'Does the eval wedge belong inside fleet-ops software?', sourceUrl: 'https://www.inorbit.ai/operations', sourceLabel: 'InOrbit' },
  { name: 'Qasar Younis & Peter Ludwig', affiliation: 'Applied Intuition founders', stance: 'Shared vehicle development and verification infrastructure can scale across automotive and physical AI.', keyQuestion: 'Can enterprise AV verification budgets translate to industrial AMRs?', sourceUrl: 'https://www.appliedintuition.com/blog/series-f', sourceLabel: 'Series F blog' },
  { name: 'Seth Winterroth', affiliation: 'Eclipse partner', stance: 'General-purpose robotics is a systems problem favouring tight integration of sim, data, hardware and intelligence.', keyQuestion: 'What can an independent evaluator uniquely own alongside integrated players?', sourceUrl: 'https://eclipse.capital/blog/general-purpose-robotics-is-a-systems-problem', sourceLabel: 'Eclipse thesis (Nov 2026)' },
];

/** ChatGPT-report players. `claudeName` links duplicates in the Claude list. */
export const GPT_PLAYERS: (Player & { claudeName?: string })[] = [
  { name: 'NVIDIA (Isaac / Newton / Cosmos)', claudeName: 'NVIDIA', category: 'Platform', funding: 'Corporate; Newton under the Linux Foundation', headcount: 'Enterprise', signal: 'Isaac Sim 6.2 (Oct 2026); KION and Accenture warehouse reference case; Omniverse free for dev and production.', evidence: 'Fact', confidence: 'High', sourceUrl: 'https://developer.nvidia.com/isaac/sim/', coverage: BOTH },
  { name: 'MuJoCo / Gazebo / Drake / Genesis / ManiSkill', category: 'Open Engines', funding: 'Open projects / research grants', headcount: 'OSS communities', signal: 'Strong build-vs-buy substitutes: MJX/Warp GPU acceleration, ROS 2 Nav2 integration, hydroelastic contact.', evidence: 'Fact', confidence: 'High', sourceUrl: 'https://mujoco.readthedocs.io/en/latest/mjx.html', coverage: BOTH },
  { name: 'Bifrost AI', claudeName: 'Bifrost', category: 'Eval & V&V', funding: '$8M Series A (2024)', headcount: '11–50', signal: 'Stardust synthetic imagery and Manifold eval ($6/GPU-hr); lists NASA, Honda, ST Engineering.', evidence: 'Fact', confidence: 'Med', sourceUrl: 'https://www.bifrost.ai/', coverage: BOTH },
  { name: 'Parallel Domain', claudeName: 'Parallel Domain', category: 'Synthetic Data & Real-to-Sim', funding: '$30M Series B (2022)', headcount: '11–50', signal: 'Shifted to log-based replicas; new CEO Zack Novak (Mar 2026); Foretellix digital-twin partnership.', evidence: 'Fact', confidence: 'High', sourceUrl: 'https://paralleldomain.com/', coverage: BOTH },
  { name: 'Trekion', category: 'Synthetic Data & Real-to-Sim', funding: 'Undisclosed (Berkeley SkyDeck)', headcount: '2–10', signal: 'Site reconstruction, physical calibration and demo augmentation; failure-case eval in development.', evidence: 'Fact', confidence: 'Med', sourceUrl: 'https://trekion.ai/about', coverage: BOTH },
  { name: 'Idealworks', category: 'Industrial Twins', funding: 'Founded inside BMW Group', headcount: '51–200', signal: 'BMW Munich seat production uses iw.hubs; iw.sim (Omniverse Mega) emulates mixed fleets; Oct 2026 AMR navigation paper with NVIDIA.', evidence: 'Fact', confidence: 'High', sourceUrl: 'https://www.idealworks.com/en/automation-infrastructure/iw-sim', coverage: GPT },
  { name: 'Siemens / RoboDK', claudeName: 'Siemens / Dassault', category: 'Industrial Twins', funding: 'Public / established', headcount: 'Enterprise / mid', signal: 'Siemens Process Simulate X €10.1k–21.6k per user/yr; RoboDK $3,995 perpetual / $17,995 calibration.', evidence: 'Fact', confidence: 'High', sourceUrl: 'https://robodk.com/pricing', coverage: BOTH },
  { name: 'Google DeepMind (Genie 4)', category: 'World-Model Labs', funding: 'Alphabet', headcount: 'Enterprise', signal: 'Genie 4 announced; Waymo builds on Genie 3; Veo-based evaluator for Gemini Robotics.', evidence: 'Fact', confidence: 'High', sourceUrl: 'https://deepmind.google/models/genie/', coverage: BOTH },
  { name: 'Genesis AI', claudeName: 'Genesis AI', category: 'Robot Foundation Models', funding: '$500M Series A @ $3.5B (Nov 2026)', headcount: '~60–150', signal: 'GENE-26.5 model and dexterous hand; LG CNS partner; in-house sim; Eclipse, Khosla, Premji.', evidence: 'Fact', confidence: 'High', sourceUrl: 'https://www.genesis.ai/news/press-release-gene-265', coverage: BOTH },
  { name: 'Waymo / Figure', category: 'In-House Sim', funding: 'Alphabet / venture', headcount: 'Enterprise', signal: 'Internal simulation for own vehicles and humanoids (Figure Helix 02; Waymo World Model, Feb 2026).', evidence: 'Fact', confidence: 'High', sourceUrl: 'https://www.figure.ai/news/helix-02', coverage: BOTH },
  { name: 'Robocurve', claudeName: 'Eval seeds: Robocurve, SafeWorld, Positronic, Physicl, Midcentury', category: 'Eval & V&V', funding: '$10M seed (Sep 2026)', headcount: '2–10', signal: 'Led by Initialized; independent physical evaluations as a Public Benefit Corporation.', evidence: 'Fact', confidence: 'High', sourceUrl: 'https://robocurve.org/blog/seed-raise/', coverage: BOTH },
  { name: 'InOrbit.AI', category: 'Eval & V&V', funding: 'Series A (Sep 2025, undisclosed)', headcount: '11–50', signal: 'OTTO ecosystem partner; shared sim/real mission execution with Ekumen.', evidence: 'Fact', confidence: 'High', sourceUrl: 'https://www.inorbit.ai/operations', coverage: GPT },
  { name: 'Applied Intuition / Foretellix', claudeName: 'Applied Intuition', category: 'Eval & V&V', funding: '$600M Series F @ $15B / $135M raised', headcount: '1,000+ / ~130', signal: 'Enterprise AV verification precedent; Applied launched Dana (Jul 2026); Foretellix on NVIDIA Halos SAFE.', evidence: 'Fact', confidence: 'High', sourceUrl: 'https://www.appliedintuition.com/press-releases/applied-intuition-launches-dana', coverage: BOTH },
];

export const OFFERS: Offer[] = [
  { rank: 1, title: 'Site acceptance test service', buyer: 'AMR integrator delivery director / plant lead', pain: 'A route or software change delays handover and nobody agrees what failed.', mvp: 'One route, one change, accessible controller; paired virtual/real tests plus go/hold/retest sign-off.', effortWeeks: '3–5 wks', impact: 'High', defensibility: 'Permissioned outcomes across versions and sites.', risk: 'OEM bundles good-enough sim, or rework savings are below the fee.', sourceUrl: 'https://www.idealworks.com/en/automation-infrastructure/iw-sim', sourceLabel: 'Comparator: iw.sim', claudeMatch: 'Claude #1: change re-validation and acceptance evidence', coverage: BOTH },
  { rank: 2, title: 'Field incident → regression test', buyer: 'AMR OEM or multi-site integrator', pain: 'Failure tickets recur after map or firmware updates.', mvp: 'Import one log format, extract the initial state, author 3–5 incident tests, compare two versions.', effortWeeks: '3–6 wks', impact: 'High', defensibility: 'Versioned incident corpus plus reusable controller adapters.', risk: 'Proprietary planners and missing raw telemetry block closed-loop replay.', sourceUrl: 'https://www.inorbit.ai/operations', sourceLabel: 'Comparator: InOrbit', claudeMatch: 'Claude #3: site acceptance and drift monitoring (failure replay)', coverage: BOTH },
  { rank: 3, title: 'Independent supplier bake-off', buyer: 'Plant buyer comparing two stacks', pain: 'Vendor demos use incomparable conditions.', mvp: 'Freeze task mix, evidence rules and hardware window; blind version labels plus operating-cost proxies.', effortWeeks: '4–8 wks', impact: 'Med-High', defensibility: 'Hard-to-copy buyer relationships and physical ground truth.', risk: 'Vendors refuse comparable access or dispute fairness.', sourceUrl: 'https://robocurve.org/', sourceLabel: 'Comparator: Robocurve', claudeMatch: 'Not in the Claude ranking', coverage: GPT },
  { rank: 4, title: 'Calibrated site-twin service', buyer: 'Systems integrator or brownfield factory', pain: 'CAD and the operational floor diverge.', mvp: 'Convert one zone, fixture and robot model; deliver replay residuals and a maintenance estimate.', effortWeeks: '4–10 wks', impact: 'Med-High', defensibility: 'Calibration histories; enables offers 1 and 2.', risk: 'Bespoke capture becomes low-margin consulting.', sourceUrl: 'https://trekion.ai/about', sourceLabel: 'Comparator: Trekion', claudeMatch: 'Claude #5: scan-to-sim site twins (onboarding step)', coverage: BOTH },
  { rank: 5, title: 'Sim-to-real validation SDK', buyer: 'Robotics QA engineering team', pain: 'Cannot tell which simulator prediction to trust.', mvp: 'Pair real/sim episode IDs, compute rank and absolute error, track false passes by failure family.', effortWeeks: '4–7 wks', impact: 'Med', defensibility: 'Needs unique field labels or workflow distribution.', risk: 'A standalone metrics package is easy to replicate.', sourceUrl: 'https://www.withplayground.ai/research/sim-to-real-gap', sourceLabel: 'Playground gap study', claudeMatch: 'Claude #2: sim-to-real correlation audit and release gate', coverage: BOTH },
  { rank: 6, title: 'Manipulation regression campaigns', buyer: 'VLA / humanoid labs', pain: 'Need external tests before checkpoint release.', mvp: 'Two public suites plus a physical spot-check, fixed task mix and reproducibility manifest.', effortWeeks: '5–9 wks', impact: 'Med', defensibility: 'Extends the independent-eval thesis to manipulation.', risk: 'Bifrost, Robocurve and open suites already aggregate demand.', sourceUrl: 'https://www.bifrost.ai/', sourceLabel: 'Comparator: Manifold', claudeMatch: 'Claude #2 (lab audit) and #6 (SEA eval lab)', coverage: BOTH },
  { rank: 7, title: 'Licensed scenario / asset packs', buyer: 'SI engineering teams', pain: 'Repeatedly modelling common docks and obstructions.', mvp: '10 parameterised scenarios with versioned geometry, metrics and calibration provenance.', effortWeeks: '4–8 wks', impact: 'Med', defensibility: 'Distribution channel after several deployments.', risk: 'Unclear reuse rights, thin liquidity, free substitutes.', sourceUrl: 'https://arxiv.org/abs/2602.11337', sourceLabel: 'MolmoSpaces open assets', claudeMatch: 'Claude #7: avoid (commoditised)', coverage: BOTH },
];

/** Sim-to-real correlation evidence from both reports. Values are rank/Pearson correlations (0–1). */
export const CORRELATIONS = [
  { label: 'RoboWorld vs RoboArena leaderboard', value: 0.989, kind: 'World model', note: 'Self-reported', url: 'https://arxiv.org/abs/2607.01060', coverage: CLAUDE },
  { label: 'PolaRiS phone-video twins', value: 0.98, low: 0.81, kind: 'Real-to-sim', note: 'Worst case 0.81', url: 'https://doi.org/10.15607/rss.2026.xxii.062', coverage: CLAUDE },
  { label: 'MolmoSpaces (own study)', value: 0.96, kind: 'Physics sim', note: 'Self-reported', url: 'https://arxiv.org/abs/2602.11337', coverage: GPT },
  { label: 'Runway GWM Robotics', value: 0.95, kind: 'World model', note: 'Own study', url: 'https://runway.com/research/accelerating-robot-policy-evaluation', coverage: CLAUDE },
  { label: 'SIMPLER (RT-1 era, 2024)', value: 0.92, kind: 'Physics sim', note: '', url: 'https://arxiv.org/abs/2405.05941', coverage: BOTH },
  { label: 'SimFoundry digital cousins', value: 0.911, kind: 'Real-to-sim', note: 'NVIDIA-affiliated', url: 'https://arxiv.org/html/2606.28276v4', coverage: CLAUDE },
  { label: 'Mirrored sim vs its real setup', value: 0.91, kind: 'Physics sim', note: 'Playground meta-analysis', url: 'https://www.withplayground.ai/research/sim-to-real-gap', coverage: GPT },
  { label: 'Veo world-model evaluator', value: 0.86, kind: 'World model', note: 'Underpredicts absolute success', url: 'https://arxiv.org/html/2512.10675', coverage: CLAUDE },
  { label: 'WorldGym', value: 0.78, kind: 'World model', note: '', url: 'https://arxiv.org/abs/2506.00613', coverage: CLAUDE },
  { label: 'SIMPLER on 2026 VLAs', value: 0.4, kind: 'Physics sim', note: 'Replication on π0 / GR00T-era policies', url: 'https://arxiv.org/html/2606.10366v1', coverage: CLAUDE },
];

export const MARKET_ROWS = [
  { label: 'Bottom-up AMR first projects', low: 1.18, high: 70.5, mid: 11, display: '$1.2M–70.5M', isEst: true, report: 'ChatGPT' },
  { label: 'Third-party eval pool', low: 10, high: 170, display: '$10M–170M', isEst: true, report: 'Claude' },
  { label: 'Bottom-up compute + tooling', low: 89, high: 868, mid: 400, display: '$89M–868M', isEst: true, report: 'Claude' },
  { label: 'QY Research 2025', value: 598, display: '$598M', isEst: false, report: 'Claude' },
  { label: 'Global Info Research 2025', value: 616, display: '$616M', isEst: false, report: 'ChatGPT' },
  { label: 'ABI Research 2025 (implied)', value: 750, display: '~$750M', isEst: false, report: 'Claude' },
  { label: 'TBRC 2025 (incl. services)', value: 1940, display: '$1.94B', isEst: false, report: 'Both' },
  { label: 'TBRC 2030 forecast', value: 4110, display: '$4.11B', isEst: false, report: 'Both' },
  { label: '360iResearch 2025 (outlier)', value: 6880, display: '$6.88B', isEst: false, report: 'Claude' },
];

export const COST_ROWS = [
  { label: 'Batched sim, 20× parallel', low: 0.068, display: '$0.07/h', isEst: true, report: 'ChatGPT' },
  { label: 'L40S GPU-hour (Runpod)', low: 1.09, display: '$1.09/h', isEst: false, report: 'ChatGPT' },
  { label: 'H100 on demand (range)', low: 2.0, high: 12.29, display: '$2.00–12.29/h', isEst: false, report: 'Claude' },
  { label: 'Raw egocentric video', low: 15, high: 40, display: '$15–40/h', isEst: false, report: 'Claude' },
  { label: 'Action-labelled data', low: 50, high: 90, display: '$50–90/h', isEst: false, report: 'ChatGPT' },
  { label: 'Managed teleop, APAC', low: 15, high: 150, display: '$15–150/h', isEst: true, report: 'Claude' },
  { label: 'Teleop at 40% yield (model)', low: 125, display: '$125/h', isEst: true, report: 'ChatGPT' },
  { label: 'US marketplace teleop list', low: 450, high: 1200, display: '$450–1,200/h', isEst: false, report: 'Claude' },
];

export const PERSONAS = [
  { title: 'Robotics CEO / founder', role: 'Economic buyer', message: 'Every failed go-live is a lost customer. Rehearse it first.', slug: '01-robotics-ceo-founder' },
  { title: 'CTO / VP Engineering', role: 'Build-vs-buy owner', message: 'Keep your stack. Skip the twin-building and calibration grind.', slug: '02-cto-vp-engineering' },
  { title: 'Robot learning / eval lead', role: 'Champion', message: 'Know which checkpoint wins on the real floor, not just in sim.', slug: '03-head-of-robot-learning-eval' },
  { title: 'VP Deployment / field ops', role: 'Outcome owner', message: 'Turn every field failure into a test you rerun before the next site.', slug: '04-vp-deployment-field-ops' },
  { title: 'Operations / automation director', role: 'Site budget owner', message: 'Validate every change before it touches your floor.', slug: '05-operations-automation-director' },
  { title: 'Systems integrator', role: 'Channel', message: 'Commission virtually, accept faster, bid with evidence.', slug: '06-systems-integrator' },
  { title: 'Safety, compliance, certifiers', role: 'Gatekeeper', message: 'Repeatable, version-linked evidence for every release.', slug: '07-safety-compliance-certifier' },
];
