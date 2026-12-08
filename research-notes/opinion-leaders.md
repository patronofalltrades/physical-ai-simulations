# Key Opinion Leaders: Robotics Simulation, Sim-to-Real, World Models and Robot Policy Evaluation (as of Dec 8, 2026)

Notes on method and caveats (read first):
- Affiliations below were checked against 2026 sources (LinkedIn snapshots dated Nov–Dec 2026, company press releases, personal sites). Anything older than 12 months (before Dec 2025) is flagged **[OLDER]**.
- Quotes are all under 15 words and copied from the linked source. Where a source paraphrases a person (for example a dinner write-up), I say so.
- **X handles:** only @xiao_ted (Ted Xiao) appeared in a fetched source ([Robotics Weekly](https://roboticsweekly.news/stories/robocolosseum-open-robot-eval-20000-trials)). Other handles marked "(unverified)" come from prior knowledge and were not re-checked in this session. Confirm them before publishing.
- Big 2026 affiliation changes found: Russ Tedrake left TRI and is now CEO of **Walden Robotics**. Fei-Fei Li is now **EVP and Chief Scientist at AMD** (AMD bought World Labs; the deal closed Nov 16, 2026). Lerrel Pinto is now at **Meta Superintelligence Labs** (Meta bought his company ARI). Eric Jang **left 1X** in Jan 2026; his new affiliation was not found. Ted Xiao is now at **Prometheus**. Yann LeCun is now at **AMI Labs**. Vincent Vanhoucke is at **Waymo**.
- Context the writer should know: several late-2026 sources mention general-purpose robotics models from frontier labs, for example OpenAI "GPT 6 Astra" and "Dream-1", and they cite the RoboColosseum results ([Paxton](https://itcanthink.substack.com/p/robotics-evaluation-is-changing-fast); [Berkeley News](https://news.berkeley.edu/2026/11/09/recent-advances-in-ai-are-creating-a-paradigm-shift-for-robotics/)). That changes the evaluation debate. I did not verify these model claims independently.

## Key Question 1: Who argues "sim is the path" vs. "real-world data is the bottleneck, sim won't close the gap" vs. "world models will replace physics sims"?

### Takeaway
The field splits into roughly four camps:
1. **NVIDIA and simulation vendors** say compute and simulation can replace collecting data in the real world ("compute is the new data").
2. **Physical Intelligence (Levine, Finn, Hausman), Goldberg and Brooks** say real deployment data is irreplaceable, and that physics sim fails for contact-rich manipulation. They accept sim only for locomotion and for evaluation.
3. **The world-model camp (Jim Fan/NVIDIA GEAR, 1X, World Labs, Google DeepMind/Waymo)** says learned neural simulators will overtake hand-built physics engines. LeCun is a contrarian inside this camp: he argues that video-generating "world simulators" are the wrong kind of world model.
4. **The "no golden path" pragmatists (Pathak/Skild, Yuke Zhu, Agility, most VCs)** say to mix video, sim and teleop.

Almost everyone agrees that physics sim works for locomotion and fails for manipulation.

### Cited Findings

#### Camp A: Simulation and synthetic data as the scaling path

**1. Rev Lebaredian**
- **Affiliation:** VP Omniverse and Simulation Technology, NVIDIA (the exact title was not re-verified; NVIDIA blog Dec 2, 2026 confirms he is at NVIDIA).
- **Argument:** Simulation lets you turn compute into physical-world data. The old "data moat" built from fleet data is gone, and you can train and evaluate in a loop with no human in it.
- **Quote:** "the data moat has now disappeared, and compute is the new data" — [GTC 2026 S81598](https://www.nvidia.com/en-us/on-demand/session/gtc26-s81598/). Also: simulation is "the only scalable solution" to the lack of physical data (summary of SCSP AI+ Expo, May 2026) — [Teahose](https://www.teahose.com/podcast/SCSP/Rev%20Lebaredian%20(NVIDIA)%20%E2%80%94%20SCSP%20AI%2B%20Expo).
- **Where he publishes:** GTC keynotes, [LinkedIn](https://www.linkedin.com/posts/revlebaredian_nvidiagtc-openusd-activity-7433236845380935683-nXGR), [NVIDIA blog](https://blogs.nvidia.com/blog/gtc-washington-dc-rev-lebaredian/). X @RevLebaredian (unverified).

**2. Oliver Hsu (investor)**
- **Affiliation:** a16z.
- **Argument:** Simulation and synthetic data are "the infrastructure layer" that solves physical AI's data constraint. Simulation scales with compute, not labor, so investing in sim has outsized leverage. He also says reliability at scale is the remaining bottleneck, and RL post-training is the answer.
- **Quote:** "Simulation is the universal data engine for physical world AI." — [a16z, Apr 15, 2026](https://a16z.com/frontier-systems-for-the-physical-world/).
- **Where he publishes:** a16z essays.

**3. Marco Hutter**
- **Affiliation:** Professor, ETH Zurich. Lead of the RAI Institute (Zurich) since 2024. Co-founder of ANYbotics.
- **Argument:** Sim-to-real RL is now the default for legged locomotion, trainable on a laptop in minutes. The biggest reality gap is in the actuators. Careful system identification beats blindly randomizing everything. ANYbotics inspection robots learn facility routes in a digital twin "without the robot ever being there."
- **Quote:** "spend a lot of time to model your system as well as possible" — [CROS2026 plenary (YouTube)](https://www.youtube.com/watch?v=AeqU1-8xLI8).
- **Where he publishes:** Talks at IEEE RAS, CROS and GTC ([GTC24](https://www.nvidia.com/en-us/on-demand/session/gtc24-s63140/) [OLDER]). X handle not found.

#### Camp B: Real-world data is the bottleneck; sim won't close the manipulation gap

**4. Sergey Levine**
- **Affiliation:** Co-founder, Physical Intelligence. UC Berkeley.
- **Argument:** Simulation, human video and handheld grippers are all "sporks": surrogates that fit only where the surrogate and reality intersect. As models get stronger they fit the discrepancies too. Real data should be primary, and other data only supplements it. Deployment data becomes the dominant source once the flywheel starts.
- **Quote:** "real data is indispensable" — [Sporks of AGI, Jul 21, 2025](https://sergeylevine.substack.com/p/sporks-of-agi) [OLDER].
- **Other sources:** Real-robot data "will be the biggest enabling factor" ([Oct 2024 Substack](https://sergeylevine.substack.com/p/the-promise-of-generalist-robotic) [OLDER]). Recent podcast "Building LLMs for the Physical World" (Mar 31, 2026), with no quote extracted — [Exa podcast library](https://exa.ai/library/podcast/vdy1yqm5g4b/episode/l2czly7hmq0).
- **Where he publishes:** Substack "Learning and Control"; [Dwarkesh podcast, Sep 2025](https://www.dwarkesh.com/p/sergey-levine) [OLDER]. X @svlevine (unverified).

**5. Chelsea Finn**
- **Affiliation:** Co-founder, Physical Intelligence. Assistant Professor, Stanford ([LinkedIn, Dec 2026](https://linkedin.com/in/cbfinn)).
- **Argument:** "Train must match test." Real robots doing real jobs will fuel foundation models. In robotics, the analogue of LLM synthetic data is autonomous RL experience, not simulation. She is most positive about sim and synthetic data for **evaluation**.
- **Quote:** "there's no substitute for the robot experience itself" — [YC Startup Podcast, Aug 13, 2026](https://exa.ai/library/podcast/704cv1ktbwq/episode/b0r50q1xvjg). Sim for eval: "no replacement for real data… simulation and synthetic data… on the evaluation side" (Jul 2025 talk) — [RealAlpha transcript](https://realalpha.app/s/real-robot-data-remains-essential-for-generalization/) [OLDER].
- **Where she publishes:** [Possible podcast](https://www.possible.fm/podcasts/chelseafinn/), YC podcast. X @chelseabfinn (unverified).

**6. Karol Hausman**
- **Affiliation:** Co-founder and CEO, Physical Intelligence ([Generalist, Mar 2026](https://www.generalist.com/p/karol-hausman-physical-intelligence)).
- **Argument:** Locomotion transfers from sim because you only need to model your own body. Manipulation fails because you must model the whole world. Deployment data becomes "basically negative" cost. Per a dinner write-up, Hausman says robot data scarcity is ending fast, the real bottleneck is the last 5% of reliability (an RL problem), and sim's near-term job is evaluation, with asset creation as the blocker for using sim as a data source.
- **Quote:** "the cost of that data collection is basically negative" — [Sequoia Training Data podcast](https://sequoiacap.com/podcast/training-general-robots-for-any-task-physical-intelligences-karol-hausman-and-tobi-springenberg) (undated; likely late 2025, around the π*0.6 release; possibly [OLDER]). The evaluation point is the host's paraphrase, not a direct quote — [Icons, Aug 17, 2026](https://svicons.com/p/karol-hausman-physical-intelligence).
- **PI colleague Tobi Springenberg:** all of PI's RL for π*0.6 ran on real systems. His example is a chocolate-box task that failed because of stuck-together cardboard, a failure "that wouldn't happen in sim" (same Sequoia link).
- **Where he publishes:** Podcasts (Sequoia, The Generalist). X @hausman_k (unverified).

**7. Ken Goldberg (contrarian)**
- **Affiliation:** William S. Floyd Jr. Distinguished Chair, UC Berkeley. Co-founder and Chief Scientist, Ambi Robotics. Co-founder, Jacobi Robotics ([LinkedIn, Nov 2026](https://linkedin.com/in/goldbergken)).
- **Argument:** Robotics has a "100,000-year data gap." Sim works for flying and walking but not manipulation, because of contacts, deformation and friction. Real deployment flywheels (Waymo, Ambi's 22 years of robot data) plus "good old-fashioned engineering" (GOFE) can close the gap.
- **Update, Nov 2026:** "agentic robotics." AI agents write modular robot programs and rehearse them in NVIDIA Isaac sim. This is now deployed on 30% of Ambi's US fleet. Goldberg calls it a path forward "that doesn't require any additional data" ([Berkeley News, Nov 9, 2026](https://news.berkeley.edu/2026/11/09/recent-advances-in-ai-are-creating-a-paradigm-shift-for-robotics/)).
- **Quote:** "simulation is notoriously unreliable for robot manipulation" — [Science Robotics, Aug 27, 2025](https://www.science.org/doi/10.1126/scirobotics.aea7390) [OLDER].
- **More recent:** MIT talk, Apr 2026 — [YouTube](https://www.youtube.com/watch?v=EtK5es0jVM4). Write-up — [Eventual blog, Jul 2026](https://www.eventual.ai/blog/what-if-data-alone-wont-solve-robotics).
- **Where he publishes:** Science Robotics editorials, talks, [Foundation Capital](https://foundationcapital.com/ideas/what-robots-can-(and-can-t)-do-in-2025). X @Ken_Goldberg (unverified).

**8. Rodney Brooks (contrarian)**
- **Affiliation:** Co-founder and CTO, Robust.AI ([Automated podcast, Oct 28, 2026](https://exa.ai/library/podcast/hjlkvnydc75/episode/pdrkbpyjszs)).
- **Argument:** Humanoid companies collect the wrong data (vision-only, no touch or force) and learn the wrong thing (reactive policies rather than plans). Simulation has "similar limitations" ([Ars Technica, Oct 2025](https://arstechnica.com/ai/2025/10/why-irobots-founder-wont-go-within-10-feet-of-todays-walking-robots/) [OLDER]). Suction grippers have improved, but learning has not sped up progress on articulated hands.
- **Quote:** "Deployable dexterity will remain pathetic compared to human hands beyond 2036." — [Predictions Scorecard, Jan 1, 2026](https://rodneybrooks.com/predictions-scorecard-2026-january-01/).
- **Essay:** [Why Today's Humanoids Won't Learn Dexterity, Sep 26, 2025](https://rodneybrooks.com/why-todays-humanoids-wont-learn-dexterity/) [OLDER].
- **Where he publishes:** rodneybrooks.com (annual scorecard every Jan 1), Automated podcast. X @rodneyabrooks (unverified).

**9. Lerrel Pinto**
- **Affiliation:** Research Director, Meta Superintelligence Labs (since May 2026, after Meta bought his company ARI). Assistant Professor, NYU. Previously co-founded Fauna Robotics, which Amazon bought ([lerrelpinto.com](https://www.lerrelpinto.com/); [LinkedIn](https://linkedin.com/in/lerrel)).
- **Argument:** Teleop-heavy robot data "is hitting a wall." Robots should learn directly from humans (smart-glasses human data, for example HUG, "train humanoid hands without any robot data"), use touch, and plan.
- **Quote:** "Chasing more of the same is a dead end." — ["Robot Data is Not Enough Data" talk, Feb 2026](https://cail.columbia.edu/events/2026-02-06-lerrel-pinto).
- **Where he publishes:** LinkedIn, Road to Autonomy podcast. X @LerrelPinto (unverified).

**10. Shuran Song**
- **Affiliation:** Assistant Professor, Stanford (REAL lab) ([RoboTube, Jun 2026](https://robotube.tv/shuran-song-making-manipulation-as-simple-as-possible-but-not-simpler-umi-and-scalable-robot-learning-eth-zurich/)).
- **Argument:** The bottleneck is not human demonstrators or data quantity. It is the lack of an intuitive, standardized interface. UMI handheld grippers sit between lab teleop and in-the-wild video, and the shared dataset has more than 1M demos. For sim, her worry is the per-task **setup cost**, not accuracy.
- **Quote:** "The data problem is actually not a quantity problem." — [James Le write-up of her ETH lecture, Oct 2026](https://jameskle.com/writes/frontiers-of-embodied-ai). Sim setup cost — [Stanford Seminar, Oct 2026](https://exa.ai/library/podcast/tv0h81pp22w/episode/m1lrvy44k88).
- **Where she publishes:** Lectures and seminars. X @SongShuran (unverified).

#### Camp C: World models / neural simulators replace (or supplement) physics sims

**11. Jim Fan**
- **Affiliation:** Director and Distinguished Research Scientist, NVIDIA. Co-leads GEAR and Project GR00T ([LinkedIn, Nov 2026](https://linkedin.com/in/drjimfan)).
- **Argument:** Video world models are "the second pre-training paradigm." His recipe has three parts: world-action models (DreamZero, GR00T N2); scaling human egocentric video (EgoScale, a "dexterity scaling law"); and DreamDojo, a neural simulator for RL and policy evaluation. Teleop is "bottlenecked by the robot"; "compute is the new data."
- **Quote:** "It's simulation 2.0. Time for robotics to take the bitter lesson pill." — [LinkedIn DreamDojo post, Feb 20, 2026](https://www.linkedin.com/feed/update/urn:li:activity:7430663640707649536).
- **Talks:** ["Robotics: Endgame," Sequoia AI Ascent, May 2026](https://www.linkedin.com/feed/update/urn:li:activity:7458527756268752896); [GTC 2026 S81479](https://www.nvidia.com/en-us/on-demand/session/gtc26-s81479/).
- **Where he publishes:** LinkedIn; X @DrJimFan (unverified, high-reach); Sequoia Training Data podcast.

**12. Yuke Zhu**
- **Affiliation:** Associate Professor, UT Austin (RPL lab). Director and Distinguished Research Scientist at NVIDIA, co-leading GEAR ([yukezhu.me](https://yukezhu.me/)).
- **Argument:** A "data pyramid": human video and web data (exabytes), sim and synthetic data, then small amounts of real-robot data. World models act as a "data sponge" that absorbs all of these. NVIDIA is also building synthetic demo generation (MimicGen family).
- **Quote:** Simulation is "Infinite in principle, hard to scale in practice" — [Yuke Zhu slides, Jun 3, 2026](https://ut-austin-rpl.github.io/talks/building_generalist_humanoid_robots.pdf).
- **Where he publishes:** [ICRA 2026 featured talk](https://www.linkedin.com/posts/ut-texas-robotics_icra2026-icra2026-robotics-activity-7463644126643773440-008L). X @yukez (unverified).

**13. Bernt Børnich**
- **Affiliation:** CEO and founder, 1X Technologies.
- **Argument:** 1X's world model (1XWM) lets NEO learn from the robot's own video rather than from operators. 1X set up a World Model Lab in Jun 2026. Its stated recipe is: web video + egocentric + sim + teleop + on-policy data, feeding deployment RL.
- **Quote:** "intelligence scales with the number of deployed robots" — [Business Insider, Jan 16, 2026](https://www.businessinsider.com/1x-humanoid-robot-training-humans-world-models-optimus-rival-2026-1). See also [1X World Model Lab, Jun 4, 2026](https://www.1x.tech/discover/1x-world-model-lab).
- **Where he publishes:** 1X blog, press. X @BerntBornich (unverified).

**14. Eric Jang**
- **Affiliation:** Not found. He stepped down as VP of AI at 1X in Jan 2026 ([Humanoids Daily, Jan 22, 2026](https://www.humanoidsdaily.com/news/eric-jang-steps-down-as-vp-of-ai-at-1x-technologies)).
- **Argument:** Co-authored 1X's 2024 post framing world models as the solution to robot evaluation: learn a simulator from raw sensor data and evaluate across millions of scenarios.
- **Quote:** None under 15 words extracted. Paraphrase source: [1X World Model, Sep 2024](https://www.1x.tech/discover/1x-world-model) [OLDER].
- **Where he publishes:** Personal blog evjang.com; X @ericjang11 (both unverified).

**15. Fei-Fei Li**
- **Affiliation:** EVP and Chief Scientist, AMD, since Nov 16, 2026, after the World Labs acquisition. Stanford professor ([AMD press release](https://ir.amd.com/news-events/press-releases/detail/1306/amd-completes-acquisition-of-world-labs); [Fortune, Dec 8, 2026](https://fortune.com/2026/12/08/fei-fei-li-amd-godmother-of-ai-nairr-recursive-self-improvement-nvidia-brainstorm-ai/)).
- **Argument:** Robotics needs teleop, web and synthetic data together, and world models are key to the synthetic part.
- **World Labs (Jul 2026):** bought SceniX and published a real-to-sim-to-real (R2S2R) engine. It claims policies trained entirely in sim transfer across robots, and that simulated evaluation "preserves policy rankings." Its taxonomy calls the simulator "the linchpin" ([World Labs blog, Jul 28, 2026](https://worldlabs.ai/blog/real-to-sim-to-real)).
- **Quote:** "we really need to be sober about solving the data problem" — [FT, Dec 17, 2025](https://www.ft.com/content/d8fec7b5-f64a-4c5b-8439-6b8fe557be95?syn-25a6b1a6=1).
- **Where she publishes:** [Latent Space podcast](https://latent.space/p/after-llms-spatial-intelligence-and/) [OLDER, Nov 2025]; a16z podcast (Jul 2026). X @drfeifei (unverified).

**16. Yann LeCun (contrarian inside the world-model camp)**
- **Affiliation:** Founder and Executive Chairman, AMI Labs (Paris). Professor, NYU ([MIT Tech Review, Jan 22, 2026](https://www.technologyreview.com/2026/01/22/1131661/yann-lecuns-new-venture-ami-labs/); [BBC, Jul 2026](https://www.bbc.com/news/articles/cj6gr0xkyr3o)).
- **Argument:** A world model should predict in abstract representation space (JEPA). It should not be a pixel-level video generator or digital twin. On humanoids: "nobody knows how to make those robots smart enough to be useful." He also says "LLMs are largely hopeless for robotics."
- **Quote:** "A world simulator or video generation system models too many details" — [LinkedIn, Feb 10, 2026](https://www.linkedin.com/posts/yann-lecun_world-model-world-simulator-video-generation-activity-7426976812074807296-EA0g).
- **Where he publishes:** LinkedIn, [RAISE Summit 2026](https://www.youtube.com/watch?v=iDpPFAXmcZc). X/Threads @ylecun (unverified).

**17. Carolina Parada (with Demis Hassabis)**
- **Affiliation:** Senior Director and Head of Robotics, Google DeepMind ([Turn the Lens, Jan 19, 2026](https://castro.fm/episode/zBqehA)).
- **Argument:** Teleop is still the strongest data source and sim is second. GDM uses world models (Veo and Genie) and MuJoCo-based sim mainly for fast, safe **evaluation** across thousands of scenarios. There is "no very clear recipe" yet for other data sources.
- **Quote:** "we're starting to leverage world models in order to evaluate many different scenarios" — [Turn the Lens transcript, Jan 2026](https://castro.fm/episode/zBqehA). "the strongest data source is still teleoperation" — [Humanoid Hub interview (undated)](https://www.youtube.com/watch?v=gP_fdQQR8yo).
- **Demis Hassabis (CEO, Google DeepMind):** pitches Genie world models as an "infinite training loop" for agents ([Humanoids Daily, Jan 31, 2026](https://www.humanoidsdaily.com/news/google-deepmind-opens-the-portal-project-genie-and-the-quest-for-the-infinite-training-loop)). The [Genie 3 blog](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/) [OLDER, Aug 2025] says Genie 3 could train robots and evaluate agents. No direct Hassabis quote on robotics was verified.

**18. Vincent Vanhoucke**
- **Affiliation:** Distinguished Engineer, Waymo. Former head of robotics research at Google DeepMind ([vincent.vanhoucke.com](https://vincent.vanhoucke.com/)).
- **Argument:** The Waymo World Model, built on Genie 3, is used for both training and evaluation. Waymo runs "billions of miles" of simulation for long-tail cases, and sim lowers cost. Earlier he argued robotics research stops at around 70% performance while the hard part is the 9X% long tail ([Whymo?, Aug 2024](https://vanhoucke.medium.com/whymo-6926a65928f4) [OLDER]).
- **Quote:** Testing "can be done at scale much cheaper on GPUs" — [The Information TITV, Feb 9, 2026](https://exa.ai/library/podcast/gx8kn76j3y2/episode/mhwc7lgwykl).
- **Where he publishes:** [Medium (30+ essays)](https://vanhoucke.medium.com/), including "Please State your Problem in the form of an Eval" (Dec 2024) [OLDER]. X @vanhoucke (unverified).

#### Camp D: "No golden path": mix everything

**19. Deepak Pathak**
- **Affiliation:** CEO and co-founder, Skild AI. CMU (per talks).
- **Argument:** Judge each data source on three axes: scale, diversity and closeness to the robot. No single source wins. Skild pre-trains on human video plus simulation (sim provides forces and contact) and post-trains on teleop and deployment data. He uses the line "If watching was enough… I could play like Federer."
- **Quote:** "do not believe anybody if they tell you we'll solve robotics by X" — [Keynote transcript, Nov 29, 2026](https://ceointerviews.ai/interview/3445981/). See also [Davos 2026](https://ceointerviews.ai/interview/3051637/) and the [NVIDIA AI Podcast Ep. 295](https://www.youtube.com/watch?v=9YyS1R4xZ0M).
- **Where he publishes:** Talks (AI Engineer, AUTONOMOUS 2026). X @pathak2206 (unverified).

**20. Brett Adcock**
- **Affiliation:** Founder and CEO, Figure ([LinkedIn](https://www.linkedin.com/posts/brettadcock_helix-is-exceeding-what-i-thought-was-possible-activity-7374516556334215168-zHZ3)).
- **Argument:** Figure's position is sim RL for the body and real human video for the brain.
  - **Sim RL for the whole-body controller:** System 0 is trained in 200k+ parallel sim environments and transfers zero-shot ([Helix 02, Jan 27, 2026](https://www.figure.ai/news/helix-02?utm=)).
  - **Massive real human video for Helix:** Project Go-Big with Brookfield homes ([Sep 2025](https://www.figure.ai/news/project-go-big) [OLDER]). Data is "the biggest blocker" to scale.
- **Quote:** "We need an enormous amount of data." — [Figure HQ tour interview, May 2026](https://ceointerviews.ai/interview/3003985/).
- **Where he publishes:** X @adcock_brett (unverified, very high-reach), LinkedIn.

**21. Pieter Abbeel**
- **Affiliation:** Professor, UC Berkeley. Amazon Distinguished Scientist/VP/Scholar, co-leading Amazon Frontier AI & Robotics (FAR) ([LinkedIn, Nov 2026](https://linkedin.com/in/pieterabbeel); [Amazon Science](https://www.amazon.science/author/pieter-abbeel)).
- **Argument:** No direct 2026 statement on sim vs real was found. His Amazon FAR team showed a real2sim2real dexterous-manipulation pipeline live at CoRL 2026 ([Machine Dawn, Dec 5, 2026](https://machinedawn.ai/signal/pieter-abbeels-team-at-amazon-far-shows-real2sim2real-pipeline-for-c0d7346f-875c-46cc-927e-f0690c2d69da)). He invented domain randomization.
- **Quote:** Not found.
- **Where he publishes:** The Robot Brains podcast, which per [AI.info](https://ai.info/creators/pieter-abbeel) stopped posting about three years ago. X @pabbeel (unverified).

**22. Peggy Johnson and Pras Velagapudi**
- **Affiliation:** CEO and CTO, Agility Robotics.
- **Argument:** Use a mix of operational data, sim data (NVIDIA Isaac Sim) and mocap demos. Sim is best for low-level motion. Skills come from test cells and fleet logs. They report 65,000+ operational hours.
- **Quote (Johnson):** "We're not relying on just one of those areas." — [A3, Sep 17, 2026](https://www.automate.org/robotics/industry-insights/agility-robotics-ceo-on-the-realities-of-real-world-humanoid-deployment).
- **Quote (Velagapudi):** "a 99 percent success rate is often viewed as a failure" — [Tech Briefs, Jun 26, 2026](https://www.techbriefs.com/component/content/article/55435-from-simulation-to-shop-floor-bridging-the-sim-to-real-gap-for-humanoid-robots).

**23. Russ Tedrake**
- **Affiliation:** Co-founder and CEO, Walden Robotics, which spun out of TRI in Jan 2026 and launched Jul 15, 2026 with $300M at a $1.1B valuation. Toyota Professor at MIT. Former SVP of Large Behavior Models at TRI ([Walden press release](https://www.waldenrobotics.com/news/walden-robotics-launches-from-stealth); [LinkedIn](https://www.linkedin.com/posts/russ-tedrake-88648a4a_walden-robotics-general-purpose-robots-that-activity-7483098304302682113-Y3Lg)).
- **Argument:** He builds simulators (Drake, "my horcrux") and is also known for LBMs. He uses sim for two distinct things, benchmarking/eval and data generation, and runs rigorous blind A/B tests on hardware. Walden's pitch is robots that "continuously learn… through real-world practice," already in a Toyota plant.
- **Quote:** Slides note that "(many) don't believe in sim" — [Tedrake LBM slides (undated)](https://slides.com/russtedrake/large-behavior-models). Podcast: [Automated, Jul 1, 2026](https://exa.ai/library/podcast/hjlkvnydc75/episode/js0kdsslk2s).
- **Where he publishes:** Walden blog, LinkedIn, MIT course notes. X @RussTedrake (unverified).

#### Investor voices (beyond a16z above)

**24. Tanay Jaipuria**
- **Affiliation:** Wing VC.
- **Argument:** Lays out an emerging recipe: video, egocentric and real demos for pre-training; sim RL to harden policies; sim or world models for evaluation. He thinks world models are not yet ready to replace physics engines for training, and that eval and data augmentation are what work today.
- **Quote:** "simulation shouldn't be viewed as a substitute" — [Wing, Aug 2026](https://www.wing.vc/content/the-simulation-stack-in-robotics).

**25. Other firm-level views**
- **Bessemer:** "simulators for what we can formalize, and world models for everything else". Simulators "will remain essential for structured evaluation" ([BVP, Mar 10, 2026](https://www.bvp.com/atlas/can-world-models-unlock-general-purpose-robotics); no named author).
- **Angular Ventures:** "simulation works until it doesn't". The moat is a "sim-to-real-to-sim" flywheel that pulls real failures back into sim. Angular has invested in this thesis ([Angular, Jul 7, 2026](https://newsletter.angularventures.com/p/after-inference)).
- **Lux Capital (Deena Shakir):** backs a cross-embodiment, deployment-data thesis through its PI investment ([Lux, Jul 2025](https://www.luxcapital.com/news/the-age-of-embodied-intelligence-why-the-future-of-robotics-is-morphology-agnostic) [OLDER]).

### Inferences
- The live debate in late 2026 is not "sim vs. real" for **training** manipulation; the real-data camp is winning there for now. The debate is **what replaces hardware for evaluation and RL**: physics sim (Drake, Isaac), real-to-sim reconstruction (PolaRiS, World Labs R2S2R, Amazon FAR), or learned world models (DreamDojo, 1XWM, Waymo/Genie). Even PI, GDM and Finn endorse sim for eval.
- NVIDIA's messaging has moved from classical sim (Isaac) to "neural simulation" (Cosmos, DreamDojo). The "world models replace physics sims" camp is therefore partly vendor-driven. LeCun is the main high-profile critic of the video-generation version of world models.
- Pathak, Agility and Wing describe a consensus "recipe" in which sim's durable roles are locomotion and low-level control RL, robustness hardening, and evaluation, not bulk manipulation data.

### Gaps
- Not verified or dropped for lack of 2025–26 sources in this session: Xue Bin Peng, Xiaolong Wang, Jemin Hwangbo, Deepu Talla, Aaron Saunders, Andrej Karpathy, Ilya Sutskever, Martin Casado, Sarah Guo, Elad Gil, Vinod Khosla. Grace Isford (Lux partner) was found but has no robotics/sim-specific statement; she hosted a Runway world-model fireside at RAISE 2026 ([newsfilter](https://newsfilter.io/speakers/grace-isford)).
- Chris Paxton's current employer was not stated in the fetched source.
- Eric Jang's post-1X affiliation was not found.
- Most X handles were not verified in-session.
- Hassabis: no verified direct quote on robotics sim.

## Key Question 2: Who is vocal specifically about robot policy evaluation being the bottleneck?

### Takeaway
Evaluation-as-bottleneck is now a mainstream position:
- **Ted Xiao** is the loudest individual voice ("scalable evaluation is the bottleneck").
- **Chris Paxton** writes the most detailed running commentary on robot benchmarks.
- **Russ Tedrake/TRI** champions statistical rigor.
- **1X, NVIDIA (Jim Fan), World Labs, GDM (Parada) and PI (Hausman, Finn)** all pitch sim or world models first as **evaluation** tools.
- Academic real-to-sim eval work (PolaRiS from Levine/Finn/Pertsch, RobotArena ∞, WorldGym, GigaWorld-1) is building the toolchain.

### Cited Findings
- **Ted Xiao** (Founding Member of Technical Staff, Prometheus; ex-Google DeepMind) — [tedxiao.me](https://tedxiao.me/).
  - X post: "Scalable evaluation is the bottleneck to robot learning" (@xiao_ted, Nov 5, 2026) — [Robotics Weekly](https://roboticsweekly.news/stories/robocolosseum-open-robot-eval-20000-trials).
  - Oct 2026 keynote: "Verification is the ceiling for frontier post-training." Locomotion progresses fast because sim gives fast verification. Evaluating one manipulation policy can take 100+ hours of human time — [Humanoid Hub, Nov 3, 2026](https://thehumanoidhub.com/articles/ted-xiao-post-agi-verification).
  - Earlier: robot evaluation "will become the biggest bottleneck of the 2020s." He supports SIMPLER (sim eval that preserves rankings) and is cautious about world-model eval — [Substack, Dec 2024](https://agentic.substack.com/p/whats-missing-for-robot-foundation) [OLDER].
- **Chris Paxton** (Substack "It Can Think"; employer not confirmed). His Dec 4, 2026 post quotes Jason Ma of Dyna saying "evaluation is the bottleneck." He covers RoboCurve/RoboDojo and RoboColosseum, and notes that tabletop pick-and-place benchmarks are now "trivially performed" by frontier-lab models. His own line: "it's so hard to get a good signal on what's actually working" — [Paxton, Dec 4, 2026](https://itcanthink.substack.com/p/robotics-evaluation-is-changing-fast). X @chris_j_paxton (unverified).
- **RoboColosseum** (Hugging Face, BitRobot, EAIC, Jiafei Duan): 11,398 real-world evaluations across 124 sites in 41 days. Frontier agents ("Astra") reportedly topped the VLAs. The per-policy scores were not public in that source — [Robotics Weekly, Nov 2026](https://roboticsweekly.news/stories/robocolosseum-open-robot-eval-20000-trials).
- **Russ Tedrake / TRI:** "many robotics papers may be measuring statistical noise due to insufficient statistical power." 50 rollouts gives 20–30% confidence intervals. TRI ran 1,800 real plus 47,000 sim rollouts in blind A/B tests — [TRI LBM paper site](https://toyotaresearchinstitute.github.io/lbm1/) (2025, [OLDER]). STEP sequential testing method — [TRI Medium, Mar 6, 2026](https://medium.com/toyotaresearch/statistical-thinking-for-robot-policy-evaluation-from-rigorous-a-b-testing-to-effective-0ae886fbd68d).
- **Karol Hausman (per host paraphrase):** "Evaluation does not scale: the better your model gets, the more real-world samples you need." Sim's first real value is as a closed-loop eval proxy — [Icons, Aug 17, 2026](https://svicons.com/p/karol-hausman-physical-intelligence).
- **Sergey Levine and Chelsea Finn** co-authored PolaRiS (real-to-sim eval from video scans; worst-case real correlation r=0.81). It says it "does not entirely replace real-world evaluation" — [arXiv, Dec 18, 2025](https://arxiv.org/abs/2512.16881).
- **Carolina Parada (GDM):** "how do we lean on evaluating 99.9% of our policies without running it on robot." GDM uses Veo and Genie to put robots in unseen scenarios — [Humanoid Hub interview](https://www.youtube.com/watch?v=gP_fdQQR8yo) (undated); [Jan 2026](https://castro.fm/episode/zBqehA).
- **Jim Fan:** DreamDojo's "predicted success rates strongly correlate with real-world results — accurate enough to rank checkpoints" — [LinkedIn, Feb 2026](https://www.linkedin.com/feed/update/urn:li:activity:7430663640707649536).
- **1X:** a world model with 70% accuracy can pick the better of two policies 90% of the time, given a 15% real gap — [1X, Jun 2025](https://www.1x.tech/discover/redwood-ai-world-model) [OLDER].
- **World Labs:** "Robot development iterates orders of magnitude more slowly… because policy evaluation remains heavily tied to physical hardware." In their tests, sim preserved real-world rankings (2,000 sim vs. 100 real trials per checkpoint) — [World Labs, Jul 28, 2026](https://worldlabs.ai/blog/real-to-sim-to-real).
- **Academic toolchain:**
  - GigaWorld-1/WMBench: "evaluation emerges as the primary bottleneck" — [arXiv, Jul 2026](https://arxiv.org/html/2607.02642v1).
  - RobotArena ∞ (CMU) — [thesis, May 2026](https://publications.ri.cmu.edu/storage/publications/2026/05/Yash_Jangir_MSR_Thesis__Real_final_20260519170828.pdf).
  - RoboWorld (NVIDIA authors) — [arXiv, Jul 2026](https://arxiv.org/html/2607.01060v4).
  - WorldGym (Sherry Yang lab) and RoboArena, cited by [Charlotte Xia/Matt Wong, Jun 2026](https://charlottexia.substack.com/p/would-the-great-parallel-for-embodied).
- **Ken Goldberg** released an industrial-task benchmark with his agentic-robotics work at CoRL 2026 — [Berkeley News](https://news.berkeley.edu/2026/11/09/recent-advances-in-ai-are-creating-a-paradigm-shift-for-robotics/).

### Inferences
- Evaluation is the one place where the real-data camp (PI, TRI, GDM) and the sim/world-model camp (NVIDIA, 1X, World Labs) agree that synthetic environments are needed now. That makes eval the least contested entry point for a simulation product.
- The accepted bar for a sim/world-model evaluator is **rank preservation** and correlation with real outcomes, not matching absolute success rates. This bar appears in Ted Xiao's SIMPLER argument, PolaRiS, World Labs and DreamDojo.
- As frontier-lab models saturate tabletop benchmarks (Paxton), demand moves toward long-horizon, contact-rich and deployment-specific evaluation, which is where physics and world models are weakest.

### Gaps
- No 2026 primary statement from Ted Xiao on world-model eval specifically. His world-model caution dates from 2024.
- RoboColosseum per-policy results were not reviewed.

## Key Question 3: Which voices matter most for AMR/industrial deployment (not just humanoids)?

### Takeaway
For AMR and industrial deployment, the most relevant voices are practitioners who stress **reliability, uptime and deployment data** over generality:
- **Ken Goldberg (Ambi Robotics: parcel sorting, Jacobi)**
- **Rodney Brooks (Robust.AI)**
- **Marco Hutter (ANYbotics industrial inspection; sim-trained navigation from digital twins)**
- **Agility's Johnson and Velagapudi**
- **Russ Tedrake (Walden, factory deployment)**
- **Rev Lebaredian (factory digital twins, "all factories are born in simulation")**
- **Melonee Wise (Fetch co-founder)**
- **Saman Farid (Formic)**

Their shared message: sim is valued for layout, commissioning, navigation and low-level control. Learned manipulation must reach "multiple nines," and that comes from real fleet data.

### Cited Findings
- **Ken Goldberg / Ambi:** 22 years of real robot data from sorting 100M+ packages, used to train next-generation models ([Science Robotics, 2025](https://www.science.org/doi/10.1126/scirobotics.aea7390) [OLDER]). Agentic robotics with Isaac sim raised capacity by more than 15,000 packages per robot per year and is deployed on 30% of Ambi's US fleet ([Berkeley News, Nov 2026](https://news.berkeley.edu/2026/11/09/recent-advances-in-ai-are-creating-a-paradigm-shift-for-robotics/)).
- **Rodney Brooks (Robust.AI, which makes warehouse AMRs/carts):** suction-gripper dexterity has improved a lot in deployment, while articulated hands have not. There is "plenty of room for mechanical design" — [Scorecard, Jan 2026](https://rodneybrooks.com/predictions-scorecard-2026-january-01/).
- **Marco Hutter / ANYbotics:** inspection robots learn routes "in the digital world… without the robot ever being there." Sim-to-real RL is the default for legged locomotion — [CROS2026](https://www.youtube.com/watch?v=AeqU1-8xLI8).
- **Agility (Velagapudi):** "multiple nines" reliability is needed. Sim is best for low-level control. Skills come from customer-replica test cells and the production data lake. The metrics they track are uptime, performance and reliability — [Tech Briefs, Jun 2026](https://www.techbriefs.com/component/content/article/55435-from-simulation-to-shop-floor-bridging-the-sim-to-real-gap-for-humanoid-robots). In their deployment process, customer conditions are first recreated "in simulation and physically onsite" — [Agility blog, Aug 4, 2026](https://www.agilityrobotics.com/content/agilitys-humanoid-deployment-process).
- **Peggy Johnson (Agility CEO):** 65,000+ operational hours. Digit 5 early deployments are planned for H1 2027 (stated as "first half of next year" in Sep 2026). Training mixes operational, sim and mocap data — [A3, Sep 2026](https://www.automate.org/robotics/industry-insights/agility-robotics-ceo-on-the-realities-of-real-world-humanoid-deployment).
- **Melonee Wise** (Agility CPO at the time of recording, Fetch co-founder): winners are those who "get out there in the world and stop making videos." The hard part is the long tail on site — [Automated podcast, Sep 2025](https://exa.ai/library/podcast/hjlkvnydc75/episode/w10ht06yqn4) [OLDER; current role not verified].
- **Rev Lebaredian:** "all factories are born in simulation." Commissioning and validating robot fleets requires simulating them beforehand — [GTC 2026 S81598](https://www.nvidia.com/en-us/on-demand/session/gtc26-s81598/).
- **Russ Tedrake / Walden:** robots working in production at a Toyota North America plant since Feb 2026. Walden's initial focus is manufacturing and logistics — [Walden](https://www.waldenrobotics.com/news/walden-robotics-launches-from-stealth); [Walden team](https://www.waldenrobotics.com/company.md).
- **Saman Farid (Formic CEO):** "the only way to get deployed at scale is to be useful." His view is that only edge cases from real deployments teach — [Lux, Jul 2025](https://www.luxcapital.com/news/the-age-of-embodied-intelligence-why-the-future-of-robotics-is-morphology-agnostic) [OLDER].
- **Vincent Vanhoucke (Waymo):** autonomous vehicles are the reference case for mature simulation-based evaluation, with billions of simulated miles and world-model scenario generation — [TITV, Feb 2026](https://exa.ai/library/podcast/gx8kn76j3y2/episode/mhwc7lgwykl).

### Inferences
- For an AMR/industrial sim product, the sharpest pain points these voices name are:
  - site-specific digital twins for commissioning and layout (Lebaredian, Agility, ANYbotics);
  - long-tail failure reproduction and regression testing against "multiple nines" targets (Velagapudi, Wise, Angular's sim-to-real-to-sim);
  - evaluation before pushing fleet updates (Goldberg/Ambi pushed an update to 30% of its fleet after sim rehearsal).
- AV practice (Waymo) is the most-cited proof that sim-based evaluation can carry real weight. Industrial robotics voices borrow that framing.

### Gaps
- No 2026 statements found from dedicated AMR leaders: for example Locus, Symbotic, Brad Porter (Cobot), or the CEO of Robust.AI's AMR business. These were not searched in depth because of the tool-call budget.
- Aaron Saunders (formerly Boston Dynamics CTO) was not verified.
- Melonee Wise's current (late-2026) role was not verified.
