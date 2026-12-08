# Unit Economics and Market Size: Robotics Simulation, Synthetic Data, Digital Twins

Research date: 8 Dec 2026. Labels used throughout:
- **[FACT]** = figure stated by a primary or named source (price page, filing, paper). **[EST]** = analyst / third-party estimate or forecast. **[CALC]** = my own arithmetic (shown). **[ASSUMP]** = my assumption, no source.
- Confidence: **H / M / L**. **[>12mo]** = source older than Dec 2025. **[AGG]** = third-party aggregator site of unknown provenance (many 2026 "comparison" sites are SEO-style compilations); treat as M or L and verify before publishing.

---

## 1) Market size: robotics simulation, simulators, synthetic data, digital twin (manufacturing), AV simulation, "physical AI"

### Takeaway
Analyst estimates disagree by 3x to 90x depending on definition. Dedicated robotics simulation software is roughly a $0.6–2B market in 2025 (QY Research $598M vs The Business Research Company $1.94B), synthetic data is ~$0.5–1.0B in 2026, AV simulation is ~$1.0–2.5B, while "digital twin" ($21–35B) and "physical AI" ($0.9B–$82B) are such broad buckets that they are not useful TAM numbers for a sim tooling wedge without heavy filtering. A bottom-up check suggests physical-AI-native sim + GPU spend (excluding AV and classic industrial OLP) of roughly $90M–$870M/yr, i.e. consistent with the low-to-mid analyst figures.

### Cited Findings

**1a. Robotics simulation software / robot simulator**

| Publisher (date) | Base value | Forecast | CAGR | Method / scope note | Label |
|---|---|---|---|---|---|
| ABI Research (Jun 2024 press; Sep 2024 highlight) | US$584M (2023) | US$1.39B (2030); "US$1.4B" | 21.6% CAGR for design & development sim software subset; DT 9.3%, virtual commissioning 6.4%, OLP 8.5% | "Dedicated robotics simulation software", segments: design/dev, virtual commissioning, OLP, digital twins | [EST] M [>12mo] — [ABI press](https://www.abiresearch.com/press/rapid-prototyping-training-and-product-testing-drive-a-us14-billion-robotics-simulation-software-market-by-2030); [ABI highlight](https://www.abiresearch.com/research-highlight/emerging-paradigms-in-robotics-simulation) |
| QY Research (Jun 2026) | US$598M (2025); US$632M (2026) | US$909M (2032) | 6.3% (2026–32) | "Secondary research, interviews with experts, QYResearch analysis"; industrial-focused definition | [EST] M — [QY 2026](https://www.qyresearch.com/reports/6128976/robotic-simulation-software) |
| QY Research (Nov 2025 edition) | US$527M (2024) | US$861M (2031) | 6.3% | same | [EST] M — [QY 2025](https://www.qyresearch.com/reports/5488608/robotic-simulation-software) |
| The Business Research Company via ResearchAndMarkets (May 2026; press 1 Dec 2026) | $1.94B (2025); $2.25B (2026) | $4.11B (2030) | 16.3% (2026–30) | Includes services: simulation/testing, training, maintenance, path planning, cloud sim services | [EST] M — [R&M](https://www.researchandmarkets.com/reports/6241507/robot-simulation-software-global-market-report); [GlobeNewswire 1 Dec 2026](https://www.globenewswire.com/news-release/2026/12/01/3413076/0/en/global-robot-simulation-software-market-report-2026-capitalize-on-16-3-cagr-through-2030-as-nvidia-abb-fanuc-and-dassault-syst%C3%A8mes-scale-ai-cloud-and-vr-simulation.html) |
| Growth Market Reports ("Robotic simulation & OLP software", Jun 2026) | $1.94B (2025) | $5.75B (2034) | 12.8% (2026–34) | APAC largest ($748M) | [EST] L — [GMR](https://growthmarketreports.com/report/robotic-simulation-and-offline-programming-software-market-global-industry-analysis) |
| Heimdall Insights ("Robotic simulator", incl. hardware-software environments, surgical sims) | $1.6B (2025) | $3.6B (2030) | 16.8% | Includes integrated hardware-software simulators | [EST] L — [Heimdall](https://www.heimdallinsights.com/reports/robotic-simulator-market) |
| 360iResearch via GII ("Robotics simulation", Jan 2026) | $6.88B (2025); $7.58B (2026) | $13.90B (2032) | 10.56% | Very broad scope | [EST] L — [GII](https://www.giiresearch.com/report/ires1943435-robotics-simulation-market-by-simulation-type.html) |
| Lucintel via R&M (Apr 2025) | not public | not public | 15.6% (2025–31) | APAC largest | [EST] L — [R&M Lucintel](https://www.researchandmarkets.com/reports/5930167/robot-simulation-software-market-report-trends) |

- [CALC] ABI implied total CAGR 2023→2030 = (1.39/0.584)^(1/7) − 1 = 2.380^(0.143) − 1 ≈ **13.2%** (the 21.6% headline is only the design/dev subset). ABI implied 2025 ≈ 584 × 1.132² ≈ **$0.75B**. Confidence M.
- [CALC] Disagreement on the 2025 base: TBRC $1.94B / QY $598M = **3.2x**; 360iResearch $6.88B / QY $598M = **11.5x**.

**1b. Synthetic data generation (all modalities; robotics/vision is a minority slice)**

| Publisher | Base | 2026 | Forecast | CAGR | Label |
|---|---|---|---|---|---|
| Grand View Research (pub. Oct 2024, updated Jun 2026) | $218.3M (2023) | $528.3M | $1,788.1M (2030) | 35.3% (2024–30) | [EST] M — [GVR](https://www.grandviewresearch.com/industry-analysis/synthetic-data-generation-market-report) |
| MarketsandMarkets (May 2023) | $0.3B (2023) | – | $2.1B (2028) | 45.7% | [EST] M [>12mo] — [MnM](https://www.marketsandmarkets.com/ResearchInsight/synthetic-data-generation-market.asp) |
| TBRC via R&M (Feb 2026) | $0.68B (2025) | $0.92B | $3.02B (2030) | 34.5% | [EST] M — [R&M](https://www.researchandmarkets.com/reports/6075344/synthetic-data-market-report) |
| 360iResearch via R&M (Jan 2026) | $764.84M (2025) | $1.02B | $6.47B (2032) | 35.67% | [EST] M — [R&M 360i](https://www.researchandmarkets.com/report/synthetic-data-generation) |
| Next Move Strategy (Nov 2026) | $520M (2025) | $690M | $5.9B (2035) | 26.9% | Scope counts licensed software/subscriptions/usage; excludes labelling services. [EST] M — [NextMSC](https://www.nextmsc.com/report/synthetic-data-generation-market-ic6254) |
| Market Glass via MarketResearch.com (Oct 2026) | $291.0M (2025) | – | $3.9B (2032) | 45.0% | US = $85.1M (2025). [EST] L — [MarketResearch.com](https://www.marketresearch.com/Market-Glass-Inc-v1039/Synthetic-Data-Generation-46584911/) |
| Allied Market Research (Dec 2022) | $168.9M (2021) | – | $3.5B (2031) | 35.8% | [EST] L [>12mo] — [Allied](https://www.alliedmarketresearch.com/synthetic-data-generation-market-A31749) |
| Compilations: Mordor $510M→$710M (2026, 38.96% to 2031); Fortune BI $603.6M→$791.3M (31.1% to 2034); Research Nester $447.2M→$586.8M; Precedence $584.52M (2025)→$10.78B (2035) | | | | | [EST] L [AGG] — [Axis Intelligence](https://axis-intelligence.com/synthetic-data-statistics/); [AI Services Companies](https://aiservicescompanies.com/research/synthetic-data-usage-statistics-2026/) |

- [CALC] 2026 spread: $1.02B (360i) / $528M (GVR) = **1.9x**. 2030 spread: TBRC $3.02B vs GVR $1.79B = 1.7x. Most CAGRs cluster 27–46%.
- Note: tabular data is the dominant data type (~33.7% share, NextMSC) — robotics/AV image & sensor data is a minority of this "synthetic data" market. [EST] M — [NextMSC](https://www.nextmsc.com/report/synthetic-data-generation-market-ic6254)

**1c. Digital twin (total and manufacturing slice)**

| Publisher | Base | Forecast | CAGR | Manufacturing slice | Label |
|---|---|---|---|---|---|
| MarketsandMarkets (Jul 2025) | $21.14B (2025) | $149.81B (2030) | 47.9% | Automotive & transportation largest industry; method: top-down + bottom-up, primary interviews, triangulation | [EST] M — [MnM](https://www.marketsandmarkets.com/Market-Reports/digital-twin-market-225269522.html) |
| Grand View Research (2027–35 edition) | $35.2B (2026) | $571.6B (2035) | 36.5% (2027–35) | System solutions 40.8%; on-prem 74.3%; product design & dev 38.1%; automotive & transport largest end use | [EST] M — [GVR](https://www.grandviewresearch.com/industry-analysis/digital-twin-market) |
| Grand View Research (Apr 2025 edition) | – | $155.84B (2030) | 34.2% (2025–30) | Automotive & transport >21% (2024) | [EST] M — [MarketResearch.com listing](https://www.marketresearch.com/Grand-View-Research-v4060/Digital-Twin-Size-Share-Trends-42991239/) |
| Global Market Insights (Sep 2026) | $32B (2025); $41.6B (2026) | $323.17B (2035) | 25.6% | **Manufacturing = 34.0% of 2025** → $92.1B by 2035 | [EST] M — [GMI](https://www.gminsights.com/industry-analysis/digital-twin-market) |
| Fortune Business Insights (Aug 2023) | $8.60B (2022) | $137.67B (2030) | 42.6% | – | [EST] L [>12mo] — [GlobeNewswire](https://www.globenewswire.com/news-release/2023/08/16/2726171/0/en/digital-twin-market-size-to-surpass-usd-137-67-billion-by-2030-exhibiting-a-cagr-of-42-6.html) |
| KBV Research via R&M (Mar 2024) | – | $195.4B (2030) | 41.3% | Manufacturing 19% share (2022) | [EST] L [>12mo] — [R&M](https://www.researchandmarkets.com/reports/5345548/digital-twin-market-size-share-and-trends) |
| MarketsandMarkets "Digital twin in manufacturing" page | "$27–36B" (2025) | "$140–180B" (2032) | 38–42% | System twins 44–48% | [EST] L — ranges on a vendor page, unusual for MnM; verify — [MnM DT manufacturing](https://www.marketsandmarkets.com/Market-Reports/digital-twin-manufacturing-market-192815961.html) |
| GVR Horizon "manufacturing digital twin" stat page | $5.1M (2026) | $57.1M (2035) | 26.98% | – | **Suspect / likely a units or scope error — do not use** — [GVR Horizon](https://www.grandviewresearch.com/horizon/statistics/digital-twin-market/end-use/manufacturing/global) |

- [CALC] GMI manufacturing slice 2025 = 34% × $32B ≈ **$10.9B**. KBV 19% × MnM $21.14B ≈ $4.0B (mixing sources; illustrative only). So "manufacturing digital twin" ≈ **$4–11B** (2025) depending on publisher. Confidence L–M.
- Total DT 2025/26 disagreement: MnM $21.14B (2025) vs GVR $35.2B (2026) vs GMI $32B (2025) → ~1.5x; 2030 forecasts converge near $140–156B for MnM/GVR/FBI.

**1d. AV / ADAS simulation**

| Publisher | Base | Forecast | CAGR | Label |
|---|---|---|---|---|
| Global Market Insights (Oct 2026) | $1.19B (2025); $1.40B (2026) | $4.89B (2035) | 14.86% | Applied Intuition leader with >14.77% share; top-5 (Applied, dSPACE, IPG, NVIDIA, AVL) = 37.13%. [EST] M — [GMI](https://www.gminsights.com/industry-analysis/autonomous-vehicle-simulation-solutions-market) |
| BIS Research (19 Nov 2026) | $1,625.0M (2025) | $5,520.0M (2035) | 12.75% | [EST] M — [BIS](https://bisresearch.com/insights/autonomous-vehicle-simulation-solutions-market-to-reach-5520-million-dollar-by-2035) |
| TBRC via R&M (Jan 2026) | $1.14B (2025); $1.34B (2026) | $2.4B (2030) | 15.6% | [EST] M — [R&M](https://www.researchandmarkets.com/reports/5980653/autonomous-vehicle-simulation-solutions-market) |
| Emergen Research (Nov 2025, mod. Oct 2026) | $1.05B (2025) | $4.26B (2035) | 15.0% | Method stated: bottom-up (units × ASP) reconciled with top-down vendor revenue. [EST] M — [Emergen](https://www.emergenresearch.com/industry-report/autonomous-driving-simulator-market) |
| Stratistics MRC (Oct 2026) | $1.37B (2026) | $4.45B (2034) | 15.8% | [EST] L — [MarketResearch.com](https://www.marketresearch.com/Stratistics-Market-Research-Consulting-v4058/Autonomous-Vehicle-Simulation-Forecasts-Global-46591927/) |
| Global Info Research (Jan 2026), AV + ADAS sim | $2,447M (2025) | $5,444M (2032) | 12.2% | [EST] L — [GIR](https://www.globalinforesearch.com/reports/3411625/autonomous-vehicle--av----advanced-driver-assistance-systems--adas--simulation-solution) |
| 360iResearch via GII (Nov 2026) | $2.09B (2025) | $10.27B (2032) | 25.5% | [EST] L — [GII](https://www.giiresearch.com/report/ires2176561-autonomous-vehicle-simulation-software-market.html) |
| R&M (Jun 2025) | $1.4B (2025) | $7.3B (2034) | 20.4% | [EST] L — [GlobeNewswire](https://www.globenewswire.com/news-release/2025/06/13/3099157/0/en/autonomous-vehicle-simulation-solutions-research-report-2025-2034-market-to-grow-at-a-cagr-of-20-4-to-reach-7-3-billion-boost-developments-with-cloud-based-ai-driven-platforms.html) |

- [CALC] Triangulation with the leader: GMI 14.77% × $1.19B ≈ **$176M** Applied Intuition sim revenue. Sacra says simulation & testing ≈ 33% of Applied's revenue: 33% × $474M (Bloomberg 2025 revenue) ≈ **$156M**; 33% × $830M (Sacra ARR estimate) ≈ $274M. These triangulate reasonably with the ~$1.0–1.6B AV sim market. Sources: [Sacra](https://sacra.com/research/applied-intuition-at-830m-year/); [Investing.com/Yahoo citing Bloomberg](https://finance.yahoo.com/technology/ai/articles/applied-intuition-talks-raise-1-173653699.html). Confidence M.

**1e. "Physical AI" market estimates (wildly divergent definitions)**

| Publisher (date) | Base | Forecast | CAGR | Definition note | Label |
|---|---|---|---|---|---|
| MarketsandMarkets (Apr 2026) | $0.89B (2025); $1.50B (2026) | $15.24B (2032) | 47.2% | "AI embedded within robots… real-time on-device processing"; offering incl. GPU, SoC, sensors, software, services; top-down + bottom-up | [EST] M — [MnM](https://www.marketsandmarkets.com/Market-Reports/physical-ai-market-240269196.html); [PRNewswire](https://www.prnewswire.com/news-releases/physical-ai-market-worth-15-24-billion-by-2032---exclusive-report-by-marketsandmarkets-302732794.html) |
| Grand View Research (Jun 2026, upd. Oct 2026) | $81.6B (2025); $110.8B (2026) | $960.4B (2033) | 36.1% | Hardware 53.8%; includes smart devices | [EST] M — [GVR](https://www.grandviewresearch.com/industry-analysis/physical-ai-market-report) |
| Fortune Business Insights (Nov 2026) | $33.42B (2025); $42.06B (2026) | $294.07B (2034) | 27.5% | Robotics, AVs, vision AI & smart spaces | [EST] M — [FBI](https://www.fortunebusinessinsights.com/physical-ai-market-119097) |
| Meticulous Research (Nov 2026) | $27.60B (2025); $35.80B (2026) | $412.60B (2036) | 27.7% | Autonomy stack + platforms; AV = 38.6% (2026); blended ASP $5,830/unit | [EST] M — [Meticulous](https://www.meticulousresearch.com/product/physical-ai-market-7146) |
| Mordor Intelligence (Jun 2026) | $5.06B (2025); $7.11B (2026) | $34.89B (2031) | 37.46% | Also separate "platform" ($8.12B 2025) and "ecosystem" ($22.58B 2025) reports | [EST] M — [R&M Mordor](https://www.researchandmarkets.com/reports/6260209/physical-ai-market-share-analysis-industry); [GII Japan comparison](https://www.gii.co.jp/compare/physical-ai/) |
| Acumen (Nov 2026) | $5,021.2M (2025) | $82,790.9M (2035) | 32.8% | Hardware 57.4% | [EST] L — [Acumen](https://www.acumenresearchandconsulting.com/press-releases/physical-ai-market) |
| Astute Analytica (Jun 2026) | ~$3.5B (2025) | ~$58.1B (2035) | ~32.4% | – | [EST] L — via [GII Japan comparison](https://www.gii.co.jp/compare/physical-ai/) |
| Stratistics MRC (Aug 2026) | $6.3B (2026) | $12.9B (2034) | 9.3% (est.) | – | [EST] L — via [GII Japan comparison](https://www.gii.co.jp/compare/physical-ai/) |
| IDC (2025 Worldwide Robotics Forecast) | – | "$40B+ global robotics market by 2029"; humanoid CAGR 94% through 2030 | – | Robotics hardware taxonomy, not "physical AI" per se | [EST] M — [IDC](https://www.idc.com/ap/resource-center/physical-ai/) |

- [CALC] 2025 disagreement: GVR $81.6B / MnM $0.89B ≈ **92x**. The low end (MnM, Mordor, Acumen ≈ $1–5B) counts the AI/compute/software layer; the high end (GVR, FBI, Meticulous) counts whole machines/platforms.

**1f. Bottom-up sanity check (see Inferences for assumptions)**
- Inputs with sources:
  - Humanoid vendor count: STIQ tracks **150–200** humanoid vendors (c.250 in wider sector; ~$14B raised to Feb 2026). [EST] M — [STIQ 2026 report](https://www.jabil.com/dam/jcr:b56e736c-0b0c-4b4b-bdf3-c6b28d4d611d/STIQ%202026%20HUMANOIDS%20REPORT%20v3.pdf)
  - VC Maps: **172** humanoid-ecosystem companies, $24.6B raised; 60 full-stack OEMs; 19 world/foundation-model cos; **12 "Simulation & Training" cos with $1B raised (4% of capital)**; 20 data/teleop cos with $640.6M (3%). [EST] M [AGG] — [VC Maps](https://vcmaps.com/maps/humanoid-robotics)
  - Robotics & physical AI map: **1,045** civilian robotics companies (excl. AV), incl. 89 "physical AI software & data: simulation, synthetic data, training data, teleop" cos. [EST] L [AGG] — [roboticsmap.ai](https://roboticsmap.ai/)
  - PitchBook: robotics & physical AI startups raised **$17B in Q3 2026** and **$50.4B through Q3 2026** (1.9x full-year 2025). [FACT, PitchBook data] M — [PitchBook](https://pitchbook.com/news/reports/q3-2026-robotics-physical-ai-report-welcome-to-wall-e-street)
  - Reserved H100 ≈ $2.20–2.30/GPU-hr on 12–24-month contracts. [FACT, listing] M [AGG] — [CheapestGPU](https://www.cheapestgpu.com/blog/nvidia-cosmos-3-gpu-requirements)
- [CALC + ASSUMP] Demand-side build (annual spend on simulation compute + sim tooling/assets/services, excluding AV and traditional industrial OLP seats):
  - Segment A, ~20 frontier humanoid/robot-foundation-model labs [ASSUMP]: 100–1,000 reserved H100-equivalents dedicated to sim/synthetic data/world-model inference [ASSUMP] × 8,760 h × $2.30 = $2.0M–$20.1M, plus $0.5–3M tooling/assets/services [ASSUMP] → $2.5M–$23.1M per lab × 20 = **$50M–$462M**.
  - Segment B, ~150 other funded humanoid/physical-AI startups [ASSUMP, anchored on 172 total]: 8–64 GPUs × 8,760 h × 50% utilization × $3/h = $105k–$841k, plus $20k–$200k tooling → ~$125k–$1.04M each × 150 = **$19M–$156M**.
  - Segment C, ~1,000 broader robotics companies (AMR, industrial, surgical, ag) [anchored on 1,045]: 2–10 seats at €4k–25k plus small GPU budgets → $20k–$250k each [ASSUMP] → **$20M–$250M**.
  - Total A+B+C ≈ **$89M–$868M/yr** (central ~$300–500M). Confidence **L**.
- [CALC + ASSUMP] Top-down cross-check: if 1–3% of the ~$50B of 2026 robotics/physical-AI VC is spent on sim/synthetic compute and tooling within a year [ASSUMP] → **$0.5B–$1.5B** (upper bound; PitchBook total includes defense e.g. Anduril's $5B round).

### Inferences
- The "real" addressable pool for a robotics sim/synthetic-data tools-and-services wedge today is hundreds of millions, not tens of billions. Defensible TAM anchors: robotics sim software $0.6–2B (2025), robotics slice of synthetic data (a fraction of ~$0.5–1B), AV sim ~$1–1.6B (already dominated by Applied Intuition, dSPACE, IPG, NVIDIA, AVL).
- Digital twin and physical AI headline numbers are mostly hardware/IoT/platform spend; they are useful for narrative but not for a sim wedge TAM. Cite with definition caveats.
- The bottom-up range brackets QY ($0.6B) and ABI (~$0.75B implied 2025), and sits below TBRC ($1.94B), which includes services. That supports using ~$0.5–1B as a central 2025–26 figure for robotics sim software+services excluding AV.
- Spend is highly concentrated: ~20 labs plausibly account for half or more of physical-AI sim compute spend (inference from Segment A dominating the build).

### Gaps
- No analyst estimate isolates "robotics synthetic data" (vs tabular/text). Not found.
- IDC/Gartner/ABI 2025–26 robotics sim updates are paywalled; only ABI's 2024 numbers are public.
- No primary disclosure of any humanoid lab's sim compute budget; Segment A/B per-company spend is assumption-driven (L).
- Vendor revenues for pure robotics sim players (Lightwheel, Duality, Parallel Domain, Bifrost, Genesis AI, Antioch) not disclosed; supply-side sum not possible.

---

## 2) Pricing and licensing

### Takeaway
The core platform layer is now free: Isaac Sim/Isaac Lab are Apache 2.0, and NVIDIA says Omniverse has been free for development and production since May 2026, with the $4,500/GPU/year NVIDIA AI Enterprise subscription now paying mainly for support and redistribution rights. Paid money sits in (a) GPUs (H100 $2–12/GPU-hr on demand, L40S $1.50–3.77, RTX PRO 6000 $1.80–6.38), (b) industrial seats (€4k–25k/user/year for Siemens/Visual Components; RoboDK $3,995 perpetual), and (c) synthetic-data platforms and services ($5k–15k/month platforms; per-image or per-project services; seven-figure AV contracts).

### Cited Findings

**NVIDIA Isaac Sim / Omniverse / AI Enterprise**
- [FACT] H: Isaac Sim source is Apache 2.0; free for internal R&D incl. commercial R&D; no per-seat limits. An NVIDIA AI Enterprise license is required only if redistributing Isaac Sim (with Omniverse Kit) or delivering it as a service to third parties. Selling simulation outputs (videos, reports, datasets) or selling custom code/USD assets does **not** require a license. Turn-key installation on client hardware **does**. — [Isaac Sim License FAQ](https://docs.isaacsim.omniverse.nvidia.com/latest/common/license-faq.html); confirmed in [NVIDIA forum (Feb 2026)](https://forums.developer.nvidia.com/t/licensing-inquiry-isaac-sim-commercial-r-d-service-based-business-and-pricing-confirmation/359249)
- [FACT] H: "As of May 2026, Omniverse is freely available for both development and production use with no NVIDIA AI Enterprise subscription required. Software built with Omniverse may also be freely redistributed under the same terms." Paid AI Enterprise = enterprise support; embedded licensing for partners. — [Omniverse Licensing doc](https://docs.omniverse.nvidia.com/ov/latest/common/NVIDIA_Omniverse_License_Agreement.html)
  - **Conflict:** NVIDIA's Omniverse Enterprise marketing page still states "$4,500 per GPU per year" — [nvidia.com Omniverse Enterprise](https://www.nvidia.com/en-us/omniverse/enterprise.md); and the Isaac Sim FAQ still says redistribution requires AI Enterprise. Treat the docs licensing page as most recent, but verify with NVIDIA before relying on it. A third-party summary agrees the name "Omniverse Enterprise" was folded into NVIDIA AI Enterprise in April 2026 product terms. [AGG] M — [eurokommerz](https://eurokommerz.at/blog/nvidia-omniverse-enterprise-licensing-gpus/)
- [FACT] H: NVIDIA AI Enterprise list pricing (self-managed): **$4,500/GPU 1-yr** subscription; $9,000 (2-yr); $13,500 (3-yr); $18,000 (4-yr and 5-yr); **perpetual $22,500/GPU** with 5 years support. EDU/Inception: **$1,125/GPU/yr**. Cloud marketplace: **$1/GPU-hour + instance cost**; development use free. Inception members can buy up to 64 1-yr subscriptions at the reduced price. — [NVIDIA AI Enterprise pricing guide](https://docs.nvidia.com/ai-enterprise/planning-resource/licensing-guide/latest/pricing.html)
- [FACT] H: Omniverse Enterprise subscriptions free for teaching/research institutions under the Education Pricing Program (support not included). — [nvidia.com Omniverse Enterprise](https://www.nvidia.com/en-us/omniverse/enterprise.md)
- [CALC] An 8-GPU sim server under AI Enterprise = 8 × $4,500 = **$36,000/yr** support licensing. On AWS H100 ($6.88/GPU-hr) the $1/GPU-hr marketplace fee adds 1/6.88 = **+14.5%**.

**Cloud GPU on-demand list prices (per GPU-hour, checked by trackers 1–8 Dec 2026)**

| GPU | AWS | Azure | GCP | CoreWeave | Lambda | Others / range |
|---|---|---|---|---|---|---|
| H100 (SXM, 8x) | $6.88 (p5.48xlarge $55.04/hr); also p5.4xlarge 1-GPU $6.88 | $12.29 (ND96isr H100 v5, $98.32/hr); H100 NVL 1-GPU $6.98 | $11.06 (a3-highgpu-8g, $88.49/hr); GPU-only $9.80 | $8.07 ($64.56/hr per 8-GPU node); spot $22.24/node = $2.78 | $4.59 (8x HGX); $4.69 (SXM 8x listing); $4.89 (1x SXM); $3.79 (1x PCIe); 1-Click Clusters $5.54–6.16 | Cheapest $2.00 (Together AI); median ~$3.97–4.60 across 10–46 providers |
| L40S | $1.86 (g6e.xlarge, 1 GPU); $2.62 (g6e.12xlarge); $3.77 (g6e.48xlarge) | not found | not found | $3.30 ($26.40/hr per 8-GPU node); spot $1.13 | not offered on pricing page | Crusoe $1.50; Nebius $1.55; DigitalOcean $1.57; OCI $3.50; median ~$1.67–1.80 |
| RTX PRO 6000 Blackwell (96GB) | $3.36 (g7e.2xlarge); $4.14 (g7e.12x/48xlarge) | $5.50–6.38 (NC…RTXPRO6000BSE_v6) | listed from $0.56 (g4-standard-6) per WhichVM — likely fractional, unverified | $5.42 (high-mem, $43.36/8); $4.90 (std, $39.20/8); spot $1.75 | not offered | Nebius $1.80; Hyperstack $2.10; OCI $4.50; median ~$2.10–2.47 |

Sources: [Lambda pricing](https://lambda.ai/pricing) [FACT H]; [CoreWeave pricing](https://www.coreweave.com/pricing) [FACT H]; [Data Center Census (8 Dec 2026)](https://datacentercensus.com/gpu-prices) [AGG M]; [rentservers.com (8 Dec 2026)](https://rentservers.com/gpu-prices/) [AGG M]; [American Compute (1 Dec 2026)](https://www.amcompute.com/gpu-cloud-prices) [AGG M]; [13F.ai (3 Dec 2026)](https://13f.ai/gpu-prices) [AGG M]; [Economize (8 Dec 2026)](https://www.economize.cloud/resources/gpu/pricing/) [AGG M]; [WhichVM](https://whichvm.com/gpu) [AGG L].
- CoreWeave: "up to 60% discounts over On-Demand prices for committed usage." [FACT] H — [CoreWeave](https://www.coreweave.com/pricing)
- Reserved cluster contracts (Nov 2026): RTX PRO 6000 $1.225/GPU-hr (24 mo, 256 GPUs); H100 SXM $2.20–2.30 (12–24 mo); B200 $3.84 (36 mo). [FACT, broker listing] M [AGG] — [CheapestGPU](https://www.cheapestgpu.com/blog/nvidia-cosmos-3-gpu-requirements)

**Industrial robot simulation / OLP seat prices**
- [FACT] H: **Siemens Process Simulate X** (EUR, per user/year, Siemens online store): Essentials **€10,096.20**; Standard (virtual commissioning with real PLC logic) **€15,519.87**; Advanced (robotic workcells, OLP) **€21,606.30**. — [Siemens compare page](https://www.siemens.com/en-gb/products/tecnomatix/offerings/compare-process-simulate-x-software/)
- [FACT] H: **Siemens Plant Simulation X**: Essentials €4,859.21; Standard €12,166.25 (3-yr €36,498.75); Advanced €24,235.07 per user/year (30% Cyber promo Nov 26–Dec 11). — [Siemens Plant Sim compare](https://www.siemens.com/en-us/products/tecnomatix/offerings/compare-plant-simulation-x-software/); [Plant Sim X Standard](https://www.siemens.com/en-gb/products/tecnomatix/offerings/plant-simulation-x-standard/). Partner list prices slightly lower ("ab" €4,605 / €11,530 / €22,968). — [plant-simulation.de](https://plant-simulation.de/produktueberblick/lizenzarten/kommerzielle-lizenzen/)
- [FACT, vendor-stated] H: **Visual Components Premium (simulation) €13,000/year**; Premium OLP sold separately "at a higher price point" (not stated). Visual Components' own benchmark: enterprise OLP platforms €30k–50k+/yr; mid-market ~€20k/yr; entry €4k–8k. — [Visual Components blog (Aug 2026)](https://www.visualcomponents.com/blog/manufacturing-simulation-software-what-to-look-for-in-2026/); [VC OLP blog](https://www.visualcomponents.com/blog/how-to-evaluate-brand-agnostic-olp-software-in-2026/)
- [FACT] H: **RoboDK** Professional **$3,995** permanent (1 yr maintenance included), optional maintenance **$1,500/yr**; Robot Calibration $17,995; Educational $145/yr. — [RoboDK pricing](https://robodk.com/pricing); [RoboDK buy](https://robodk.com/buy). Conflict: one trade article reports maintenance "€4,000 per year" — [Tech for Industry Show](https://www.techforindustryshow.com/en/articles/a42eb997-187f-4319-956e-81e7b201b0a9/robot-simulation-software-offline-programming-industrial-solutions-compared-and-free-options); RoboDK's own page says $1,500 (use that).
- [FACT] M: MATLAB Robotics System Toolbox $900/yr annual or $2,250 perpetual (requires base MATLAB); Webots free with support plans CHF 500 / CHF 2,500 per year; ABB RobotStudio Basic free, Premium unpriced; KUKA iiQWorks.Sim free basic; FANUC ROBOGUIDE 30-day trial, unpriced; CoppeliaSim Pro quote-only. — [Guideflow (Oct 2026)](https://www.guideflow.com/blog/robotic-simulation-software); [Robot Software Atlas](https://robotsoftwareatlas.com/offline-robot-programming-software/) [AGG]
- [CALC] RoboDK 3-yr TCO = $3,995 + 2 × $1,500 = **$6,995** vs Process Simulate X Advanced 3 yrs = 3 × €21,606 = **€64,819** (≈9x).

**Synthetic data vendors' pricing models**
- [FACT] H: **Rendered.ai** PaaS: Teams **$5,000/month** (5 members, 10 peak instances); Organizations **$15,000/month** (TAM, 20 members, 25 peak instances); also on AWS Marketplace at $15,000/month. Synthetic Data-as-a-Service priced **per labeled image** (by sensor modality and scale); model development priced per trained model; auto-labeling per image. — [Rendered.ai pricing](https://rendered.ai/pricing/); [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-5vzxjt7atew7c)
- [FACT] H: **Duality AI Falcon**: licensed **per monthly active user (seat)**, with cloud sim hours (e.g., 20 hrs/mo), storage (250 GB vs 2.5 TB/seat) and AI-token caps by tier; annual true-up. — [Duality product page](https://www.duality.ai/product). EDU tier $20/month (non-commercial); commercial tiers quoted. [FACT] M — [Bifrost comparison (Oct 2026)](https://www.bifrost.ai/blog/synthetic-data-platforms-compared/)
- [FACT/REPORTED] L: **Parallel Domain**: no public price; "some customers pay seven figures a year." — [roboticsdatacompanies.com](https://roboticsdatacompanies.com/) [AGG]
- [FACT] M: **Simuletic** (CCTV synthetic datasets): 1,000 images $149 (research) / $590 (commercial); 5k $2,400; 10k $4,500; 20k $8,500 → $0.59 → $0.42 per commercial image; custom from $1,500 for 2,500 images; enterprise from $10,000. Claims industry custom synthetic projects from large platform vendors start ~$75,000. — [Simuletic (Oct 2026)](https://simuletic.com/guides/what-cctv-training-data-costs)
- Most others (Parallel Domain, Bifrost, SKY ENGINE, Anyverse, Synetic) quote per project. [FACT] M — [Robot Data Desk](https://robotdatadesk.com/synthetic-data-providers/) [AGG]
- [CALC] Rendered.ai Teams = $60k/yr; Organizations = $180k/yr.

### Inferences
- With Isaac Sim and (per NVIDIA's docs) Omniverse free, a new entrant cannot charge for the simulator itself; monetizable layers are assets/environments, data generation services, evaluation, workflow/MLOps, and compute resale. Note the license FAQ explicitly allows selling sim outputs and USD assets without an NVIDIA license — which favors a services/data model.
- Industrial seat pricing (€10k–25k/user/yr) shows the WTP of manufacturing engineers for virtual commissioning/OLP is real and established; a physical-AI tool targeting integrators competes against €13k–22k incumbents and a $3,995 RoboDK floor.
- Hyperscaler GPU prices are 1.5–3x neoclouds; a sim service provider's gross margin depends heavily on reserved neocloud capacity ($1.2–2.3/hr) vs on-demand hyperscaler ($3.4–12.3/hr).

### Gaps
- Visual Components Essentials/Professional and Premium OLP prices: not found.
- Process Simulate on-prem (non-X) seat prices and multi-year enterprise discounts: not found.
- GCP L40S/RTX PRO 6000 per-GPU on-demand price: not reliably found.
- Parallel Domain, Applied Intuition, Foretellix, SKY ENGINE price points: not public.
- No per-scenario public pricing found for any AV/robotics sim vendor.

---

## 3) Compute cost per sim hour / per training run

### Takeaway
Single-skill RL policies are cheap: quadruped/humanoid locomotion trains in 4 minutes to 4 hours on one GPU (≈$0.30–$15 of cloud time). Robot foundation models are 3–4 orders of magnitude more: GR00T N1 pretraining used ~50,000 H100-hours (≈$100k–$615k at list prices), OpenVLA ~21,500 A100-hours (~$69k). World-model video generation (Cosmos) costs roughly $0.08–$0.73 per generated clip on list-price H100/RTX PRO 6000, or ~$15–55 per 1,000 clips on reserved capacity. Sim compute is not the main cost driver; data and people are.

### Cited Findings
**Locomotion / RL policies (sim)**
- [FACT] H [>12mo]: Isaac Gym (single A100): Ant runs in 20 s, converges <2 min (540K env steps/s); Humanoid runs in <4 min; ANYmal follows velocity targets in <2 min with 4,096 envs; rough-terrain ANYmal trained and transferred in **<20 min on RTX A6000**. AMP humanoid: ~39M samples in ~6 min vs ~30 h on 16 CPU cores in PyBullet (~300x). — [Isaac Gym paper (2021)](https://arxiv.org/pdf/2108.10470)
- [FACT] H [>12mo]: "Learning to walk in minutes": flat terrain <4 min, uneven terrain 20 min on a single workstation GPU. — [Rudin et al., CoRL 2021](https://proceedings.mlr.press/v164/rudin22a.html)
- [FACT] H [>12mo]: Isaac Lab Spot flat-terrain policy: 4,096 envs, 15,000 iterations ≈ **4 hours on an RTX 4090**, 85–95k FPS. — [NVIDIA Technical Blog (Jun 2024)](https://developer.nvidia.com/blog/closing-the-sim-to-real-gap-training-spot-quadruped-locomotion-with-nvidia-isaac-lab/)
- [FACT] H: FastSAC/FastTD3: sim-to-real humanoid locomotion (Unitree G1, Booster T1) in **15 minutes on a single RTX 4090**, with strong domain randomization. — [Seo et al., arXiv Dec 2025](https://arxiv.org/pdf/2512.01996)
- [FACT] M: Humanoid whole-body controllers: "1–4 days on one GPU is common; SONIC used 128 GPUs." — [VLA Gallery](https://vla-gallery.is-a.dev/) [AGG]
- [CALC] Spot 4 h × AWS L40S $1.86 = **$7.44**; × AWS RTX PRO 6000 $3.36 = **$13.44**. ANYmal rough terrain 20 min × Lambda A6000 $1.09/h = **$0.36**. FastSAC 15 min × $1.86 = **$0.47**. (RTX 4090 is not a hyperscaler SKU; L40S/RTX PRO 6000 used as proxies — M.)
- [FACT] H [>12mo]: GR00T-Mimic blueprint example: 1K synthetic demos, 2K iterations ≈ **0.5 h on RTX 4090** → 84% success on stacking. — [NVIDIA blog (Mar 2025)](https://developer.nvidia.com/blog/building-a-synthetic-motion-generation-pipeline-for-humanoid-robot-learning/)

**Robot foundation model training runs**
- [FACT] H [>12mo]: GR00T-N1-2B: "roughly **50,000 H100 GPU hours** for pretraining", up to 1,024 GPUs. — [GR00T N1 paper](https://arxiv.org/html/2503.14734)
- [EST] M: GR00T-N1.5 ≈ 77.3k H100-hours (Epoch scaling estimate: 50k × 250k/200k steps × 2.72B/2.2B params). — [Epoch AI data](https://github.com/epoch-research/robotic-manipulation-compute/blob/main/data/Robotics%20Models.csv)
- [FACT] H [>12mo]: OpenVLA fine-tune: 64 A100 × 14 days = **21,500 A100-hours**. RDT-1B: 48 H100 × ~1 month (+3 days fine-tune). OpenAI Dactyl (2018): up to 32 V100 × ~50 h; Rubik's cube (2019): 64 V100 for "several months". — [Epoch AI data](https://github.com/epoch-research/robotic-manipulation-compute/blob/main/data/Robotics%20Models.csv)
- [FACT] H: pi0.5 DROID fine-tune: ~2 days on 8x H100 (100k iterations); ~5 days if starting from PaliGemma. — [openpi README](https://github.com/Physical-Intelligence/openpi/blob/main/examples/droid/README_train.md)
- [FACT] H: FLOWER (950M VLA) pretrained in ~200 H100-hours (4 H100 × 48 h). — [FLOWER paper](https://raw.githubusercontent.com/mlresearch/v305/main/assets/reuss25a/reuss25a.pdf)
- [FACT/EST] M: Single-GPU fine-tune of 3B VLAs ≈ 3–6 h ≈ $4–12 per run; SmolVLA project ~30,000 GPU-hours. — [AY-Robots (Aug 2026)](https://www.ay-robots.com/blog/en/what-a-vla-training-run-really-costs) [AGG]
- [CALC]:
  - GR00T N1: 50,000 × $2.00 = **$100k** (cheapest on-demand); × $4.59 (Lambda) = **$229.5k**; × $6.88 (AWS) = **$344k**; × $12.29 (Azure) = **$614.5k**.
  - GR00T N1.5 est.: 77,300 × $4.59 = **$354.8k**.
  - OpenVLA: 21,500 × $3.19 (Lambda A100 80GB 8x) = **$68.6k**.
  - RDT-1B: 48 × 33 d × 24 h = 38,016 H100-h × $4.59 = **$174.5k**.
  - pi0.5 DROID: 8 × 48 h = 384 H100-h × $4.59 = **$1,763** (5-day variant: 960 h → **$4,406**).
  - FLOWER: 200 × $4.59 = **$918**.

**World-model / Cosmos inference**
- [FACT] H: Cosmos-Predict2 generation time per generation (Video2World at 480p, 16 FPS): 2B on H100 PCIe **79.87 s**, RTX PRO 6000 82.43 s, L40S 127.49 s, B200 30.7 s; 14B on H100 PCIe 286.46 s, RTX PRO 6000 321.9 s, B200 92.59 s. — [cosmos-predict2 performance guide](https://nvidia-cosmos.github.io/cosmos-predict2/documentations/performance.html)
- [FACT] H: Cosmos-Predict1-7B Video2World ≈ **383 s** on one H100 (end-to-end, excl. init); NIM: 121 frames ≈ 5 min on 1 H100 SXM (CP1), ~1 min on 8 GPUs (CP8). — [NVIDIA API docs](https://docs.api.nvidia.com/nim/reference/nvidia-cosmos-1_0-diffusion-7b); [NIM support matrix](https://docs.nvidia.com/nim/cosmos/3.0.0/support-matrix.html)
- [FACT/EST] M: Cosmos 3 Nano FP8 (NIM 2.1.0), 189-frame 720p text-to-video: H100 SXM 86.16 s, RTX PRO 6000 170.57 s, B200 49.86 s; at reserved rates ≈ **$53–58 per 1,000 clips** (Nano, 720p), ~$15–16 per 1,000 at 480p; Super tier $187–434 per 1,000. — [CheapestGPU (Nov 2026)](https://www.cheapestgpu.com/blog/nvidia-cosmos-3-gpu-requirements) [AGG]
- [CALC] On-demand list prices: Predict2-2B on Lambda H100 PCIe: 79.87/3600 × $3.79 = **$0.084/clip**; on AWS RTX PRO 6000: 82.43/3600 × $3.36 = **$0.077/clip**; Predict2-14B H100 PCIe = **$0.30/clip**; Predict1-7B on AWS H100: 383/3600 × $6.88 = **$0.73/clip**; Cosmos 3 Nano 720p on AWS H100: 86.16/3600 × $6.88 = **$0.165/clip ($165 per 1,000)**.
- Per second of video: NVIDIA does not state output clip duration/fps for every config. If a 121-frame Predict1 clip is played at 24 fps (≈5.0 s) [ASSUMP], AWS cost ≈ $0.73/5.0 ≈ **$0.15 per second of generated video**; at 16 fps the clip is ~7.6 s → ~$0.10/s. Confidence L.

**Data generation throughput**
- [FACT] H [>12mo]: NVIDIA generated **780,000 simulation trajectories ≈ 6,500 hours (9 months) of human demonstrations in 11 hours**; combining with real data improved GR00T N1 by 40% vs real-only. GPU count for the 11 hours not disclosed. — [GR00T N1 paper](https://arxiv.org/pdf/2503.14734v2); [NVIDIA blog](https://developer.nvidia.com/blog/building-a-synthetic-motion-generation-pipeline-for-humanoid-robot-learning/)
- [FACT] H [>12mo]: Neural trajectories: fine-tuned video models on 88 h of teleop to generate 827 h (~10x). — [GR00T N1 paper](https://arxiv.org/pdf/2503.14734v2)
- [FACT] M: Applied Intuition customers ran **>50 million simulations** covering billions of miles in 2025. — [Applied Intuition 2025 review](https://www.appliedintuition.com/blog/2025-year-in-review)

### Inferences
- A sim vendor cannot win on "cheaper compute" for locomotion RL: it is already a few dollars per run. Value is in (a) scale data generation for manipulation, (b) world-model inference pipelines, (c) evaluation at scale, where compute bills reach $10k–$1M.
- World-model clip costs of ~$0.05–0.75 per clip on list pricing imply 1M augmented clips ≈ $50k–$750k: material for labs but cheap versus real data.

### Gaps
- Cost per "sim hour" for Isaac Sim rendering-heavy (RTX sensor) data generation: not found (no published frames/s-per-GPU benchmark in $ terms).
- GPU count/hours behind NVIDIA's 11-hour 780k trajectory run: not disclosed.
- Cosmos hosted API per-second pricing (build.nvidia.com or cloud marketplaces): not found.
- Large commercial RL runs (Tesla Optimus, Figure, Boston Dynamics) compute budgets: not disclosed.

---

## 4) Cost of real-robot and teleop data

### Takeaway
Real data is priced per hour and spans ~100x: raw egocentric video $1–40/hr, UMI-style handheld demos ~$45–150/hr, managed teleop $15–150/hr (APAC managed programs) to $450–1,200/hr list (US marketplace, humanoid bimanual dexterous). US operator wages cluster at $25–48/hr (Physical Intelligence $25, Figure $32, 1X $28–46, Tesla Optimus $25.25–48). Using NVIDIA's 6,500-hour equivalence, the real-data cost of what sim produced in 11 hours would be ~$0.2–0.4M at all-in operator cost or ~$3–8M at US list prices.

### Cited Findings
**Wages (primary job postings / press)**
- [FACT] M–H: Physical Intelligence robot operators **$25/hour** (Aug 2026 posting); Figure AI humanoid robot pilots (San Jose) **$32/hour**; 1X data-collection operators **$28–36/hr** (Sep 2026), senior operators $36–46; Tesla Optimus data-collection operators (motion-capture suit) **$25.25–48/hr** (Aug 2024, [>12mo]); Micro1 contributors $25–50/hr (Oct 2025, [>12mo]); Micro1 recorder in Nigeria $15/hr (MIT Tech Review, Apr 2026); Objectways recorders in Karur, India ~$2.60/hr (NPR, Oct 2026); UMI gripper collectors in China ~RMB 20/hr (RMB 200/day). — [RobotTraining.jobs compilation (checked 18 Oct 2026)](https://robottraining.jobs/research/robot-training-data-prices) [AGG]; [Robot Wiki](https://robot-wiki.com/data-hardware/data-market/) [AGG]. Median of 26 stated US$ hourly pay lower bounds: **$25.25**.
- [FACT] M: Encord cofounder: data vendors pay contributors filming highly technical tasks "up to $150 an hour" (Business Insider, Oct 2025, [>12mo]). — [RobotTraining.jobs](https://robottraining.jobs/research/robot-training-data-prices) [AGG]

**Buyer prices per hour of data**
- [FACT, list] M: Robotics Center (San Francisco marketplace): humanoid bimanual teleop with dexterous hands **$1,200/hr**; VR-teleoperated arm+gripper episodes **$450/hr**; handheld gripper $375–600/hr; egocentric video $90–270/hr; mocap $250–900/hr (10-hour minimums). Encord: "up to $1,000/hr" (reported ceiling, LA Times). — [RobotTraining.jobs](https://robottraining.jobs/research/robot-training-data-prices); [Robot Wiki](https://robot-wiki.com/data-hardware/data-market/); [bestroboticsdataproviders](https://bestroboticsdataproviders.com/) [all AGG]
- [FACT/EST] M: Construction Physics: robot training data $60–100/hr (Oct 2026); Pantheon: custom UMI data up to $150/hr, off-the-shelf UMI ~$60/hr (Oct 2026); India egocentric $15–50/hr annotated (Inc42, Jul 2026); China embodied AI data RMB 200–500/hr overall, real-robot teleop RMB 500–1,000/hr (The Paper, May 2026). — [RobotTraining.jobs](https://robottraining.jobs/research/robot-training-data-prices) [AGG]
- [FACT, vendor rate card] M: NeuralChain (Nov 2026, per approved hour): egocentric stereo $15–38; UMI $48–96; bimanual arm teleop $86–180; Unitree G1 humanoid teleop $150–600. — [NeuralChain](https://neuralchainai.com/solutions/robot-data-collection-services-teleoperation-egocentric-capture/)
- [EST, vendor benchmarks] M: DataX Power (APAC managed programs, Jul 2026): simple single-arm teleop **$15–30/hr**; bimanual ALOHA-style **$40–80/hr** (2,000-demo bimanual program ≈ $110k–215k incl. QA); egocentric with annotation $25–60/hr; full humanoid multi-sensor **$80–150/hr** ($50–150 per usable demo; 5,000 demos = $250k–750k). Earlier DataX piece (Apr 2026): managed teleop $300–600/hr before annotation — inconsistent with the later post. — [DataX cost benchmarks](https://www.dataxpower.com/blog/humanoid-robot-data-collection-cost); [DataX Apr 2026](https://www.dataxpower.com/blog/humanoid-robot-training-data-annotation)
- [EST, vendor benchmarks] M: DexSet: all-in operator cost **$28–60 per teleop hour**; trained operators 25–40 usable episodes/hr (novice 8–12); QA rejection 10–15% (20–30% early); cost per usable episode ~$0.90–6.00; a $20k ALOHA station on two shifts amortizes to "under $3 per collection hour". Full humanoid teleop $150–400 per delivered hour. — [DexSet](https://dexset.ai/blogs/teleoperation-data-collection-robot-learning-complete-2026/); [Akmon Data](https://www.akmondata.com/blog/teleoperation-data-collection-staffing)
- [FACT] M: Robotics Center of Silicon Valley US benchmark: fully loaded, captured, labeled, packaged hour **$118/hr** (Mar 2026). — [Akmon Data](https://www.akmondata.com/blog/teleoperation-data-collection-staffing)
- [FACT, list] M: DataClue egocentric: $20/hr raw, $30/hr annotated (standard); $25/$40 complex; 1.37M+ hours in stock. Kinetic Blocks marketplace verified listings $22–175/hr (largest: 894 h for $20,000). Segments.ai annotation $2.67/hr equivalent (Core plan). — [roboticsdatacompanies.com (3 Dec 2026)](https://roboticsdatacompanies.com/) [AGG]
- Scale & revenue signals: Scale AI claims **1,000+ demonstration hours/day**, no public price; Mecka (mocap-to-robot data) company-stated **$100M+ ARR run-rate** (Jun 2026), projecting $300M by YE2026; Humyn Labs **$50M+ annualised revenue** within 6 months; Maxinsights 2.0M accumulated hours, up to 450K hours/month capacity; Toloka 10,000+ teleop hours catalog. [FACT, company-stated] M — [roboticsdatacompanies.com](https://roboticsdatacompanies.com/) [AGG]

**Sim vs real comparisons**
- [FACT] H [>12mo]: Human operators take ~1 minute to record one high-quality demonstration; NVIDIA's synthetic pipeline cut collection time "from hours to minutes." — [NVIDIA blog](https://developer.nvidia.com/blog/building-a-synthetic-motion-generation-pipeline-for-humanoid-robot-learning/)
- [FACT] H [>12mo]: DreamGen: with 10–13 real trajectories per task + neural trajectories, success rose 37%→46.4% (GR1), 23%→37% (Franka), 21%→45.5% (SO-100). — [DreamGen](https://doi.org/10.48550/arxiv.2505.12705)
- [CALC] Value of NVIDIA's 6,500 human-equivalent hours: × $28–60 (DexSet all-in) = **$182k–$390k**; × $118 (RCSV fully loaded) = **$767k**; × $450–1,200 (US list) = **$2.9M–$7.8M**. Sim side: 11 hours of unknown GPU count; even 1,024 H100s × 11 h × $4.59 = **$51.7k** (upper-bound illustration, ASSUMP on GPU count).
- [CALC] DataX bimanual: $110k–215k / 2,000 demos = **$55–108 per demo**. Robot Data Desk labour floor: $29/hr pay ÷ (80% filmed × 90% accepted) = **$40.28 per accepted hour** (their calc, verified). — [Robot Data Desk](https://robotdatadesk.com/robot-data-cost/) [AGG]
- [CALC] DexSet amortization check: $20,000 / (2 shifts × 8 h × 365 d = 5,840 h) = **$3.42/h**; with 2 × 12-h shifts (8,760 h) = $2.28/h. Their "under $3" holds only with long shifts.

### Inferences
- Labour and QA dominate real data cost; hardware is <10%. Real teleop costs ~$30–150 per usable hour in managed programs; buyers pay up to ~$1,200/hr for scarce humanoid dexterous data.
- Sim/synthetic data is 1–3 orders of magnitude cheaper per trajectory, but labs still buy real data for the "peak of the pyramid"; synthetic data's pitch is multiplying a small real seed (10x neural, 100–1,000x sim), not replacing it.
- The data-collection category is already attracting large revenue (Mecka $100M+ run-rate claimed, Humyn $50M+), which is evidence of strong WTP for data, arguably stronger than for sim tooling.

### Gaps
- Primary-source verification of Encord "up to $1,000/hr", Scale AI pricing, and Figure/Tesla internal data-ops budgets: not found.
- Most price figures come from 2026 aggregator sites; primary LA Times/BI/NPR articles were not fetched directly.
- No published UMI hardware bill of materials in this search (UMI cost captured only as $/hr data prices).

---

## 5) Cost to build and maintain assets / environments

### Takeaway
SimReady assets cost ~$50–190 per object off the shelf or scanned (Lightwheel $50–145; SIM XR from $190/object scanned & validated; packs of 10 physical items + twins from $1,900), with large free libraries (NVIDIA SimReady ~1,000 assets; Rigyd 50 open). Facility-scale digital twins run $80k–200k for one warehouse and $250k–2M+ for a plant, plus 15–20% of build per year to maintain; data integration is ~30–35% of the build.

### Cited Findings
**Assets**
- [FACT] M: Lightwheel's SimReady.com: 2,000+ rigid/articulated/deformable/liquid assets across 7 categories; paid assets ~**$50–145 each**; some CC BY-NC 4.0 free (non-commercial only); 15% discount for startups/NVIDIA Inception (from Oct 25, 2025); all commercial assets included in Lightwheel Lab Enterprise Package. — [DClaw listing](https://dclawai.com/en/simready/simready-com/) [AGG]; [Lightwheel](https://www.lightwheel.ai/asset-library); [LinkedIn announcement (Oct 2025)](https://www.linkedin.com/posts/parzival2108_simreadycom-announces-startup-pricing-to-activity-7388976722484002817-bllb); [Robotics_Notebooks wiki](https://github.com/ImChong/Robotics_Notebooks/blob/main/wiki/entities/lightwheel-simready.md)
- [FACT] M: SIM XR: themed pack (10 physical items + 10 scan-accurate SimReady USD twins validated in Isaac Sim) **from $1,900**; custom twins **from $190 per object**. — [SIM XR packs](https://simxr.tech/packs/)
- [FACT] M: simgenerator library: articulated assets 1,500 credits; environments 1,000 credits ($ per credit not stated). — [simgenerator](https://www.simgenerator.com/library/assets)
- [FACT/vendor claim] L–M: NVIDIA SimReady library ~1,000 hand-validated free assets vs 10,000–100,000+ SKUs in a real warehouse/kitchen; Rigyd claims validated OpenUSD + MJCF in ~5 minutes per asset (agentic), 50 open assets (CC BY 4.0), 42 on NVIDIA SimReady Central; manual physics annotation of Quixel/Sketchfab assets costs "engineer-hours per asset". — [Rigyd best-of](https://rigyd.com/best/3d-asset-sources-for-robotics-simulation/); [Rigyd Isaac Sim](https://rigyd.com/for/isaac-sim/) (vendor content, biased)
- [FACT] M: Lightwheel raised a **$296M Series A** (VC Maps "Simulation & Training" segment). — [VC Maps](https://vcmaps.com/maps/humanoid-robotics) [AGG]
- [CALC] Covering a 10,000-SKU warehouse at $50–190 per asset = **$0.5M–$1.9M**; at 1,000 SKUs = $50k–190k.

**Digital twin builds (warehouse / factory)**
- [EST, consultancy] M: Silent Infotech (Oct 2026): asset twin pilot (5–10 assets) $60k–120k + $2k–5k/mo, 8–12 weeks; **warehouse spatial twin (one building) $80k–200k + $3k–8k/mo, 10–16 weeks**; line/process twin with simulation $120k–250k + $4k–10k/mo, 14–24 weeks; multi-site enterprise twin $750k+, 12+ months. Budget split: data integration & cleanup 30–35%; models 20%; instrumentation 10–15%; discovery 10%; visualization 10%; testing/change 10–15%. — [Silent Infotech](https://silentinfotech.com/blog/technology-solution-14/digital-twin-cost-771)
- [EST, consultancy] M: Gradion (Aug 2026): asset twin $30k–150k per asset; process twin $150k–500k (3–6 months); facility twin **$500k–2M+** (12–24 months); annual platform & maintenance **15–20% of implementation**; cloud data $20k–100k/yr. — [Gradion](https://gradion.com/en/blog/digital-twin-manufacturing-cost-roi)
- [EST, consultancy] M: KGT Solutions (Jun 2026): mid-size plant first phase $250k–750k; ongoing $80k–200k/yr; single-line pilot $100k–150k; SCADA integration $50k–150k; platform annual costs Siemens MindSphere/Xcelerator $100k+, PTC ThingWorx $80k–200k, Ansys Twin Builder $50k–120k, Azure Digital Twins $30k–80k. — [KGT](https://kgtsolutions.com/resources/blog/digital-twin-manufacturing-plant-guide)
- [FACT, vendor price list] M: WATA (warehouse DT SaaS): $1,000–3,000/month; digital twin map creation from $10,000; platform setup $10,000/session; WMS/API integration $30,000/session; AI vision kit $500/month + $1,000 install per unit. — [WATA pricing](https://www.wata-ai.com/en/pricing)
- [FACT, case study] M: Yalantis built a digital twin of a 900,000 sq ft fulfillment center in **8 months** to validate an $18M robotics investment; found a bottleneck reducing ROI ~30% (>$3M). — [Yalantis](https://yalantis.com/works/digital-twin-tech-for-3pl-provider/)
- [FACT, case study] M: Ferrero / Siemens Plant Simulation: library set-up took 9 weeks (one-off); virtual-commissioned high-bay warehouse (8,000 pallet spaces) commissioned in **13 weeks vs 19 weeks** conventionally; target 98% availability in 3 weeks vs normally 6 months (−88%); ~95% of errors found before hot phase. — [Siemens Ferrero case](https://resources.sw.siemens.com/en-US/case-study-ferrero/). [CALC] (19−13)/19 = **31.6%** faster.
- [FACT] M [>12mo]: AWS/Amazon WAO: LiDAR-scanned level-2 digital twins; Amazon reduced time to build twins "by up to 80%". — [AWS blog (May 2024)](https://aws.amazon.com/blogs/supply-chain/aws-simulation-and-digital-twin-to-increase-warehouse-productivity/)
- [FACT] M: BMW FactoryExplorer on Omniverse: virtual factories >1M m²; projected 30% savings from optimized planning. — [NVIDIA BMW case](https://www.nvidia.com/en-us/case-studies/bmw-group-develop/)
- [FACT/vendor claim] M: Mitsubishi Electric: equipment maker cut construction 40→34 weeks, +€288,000 from earlier production; Nagoya line cycle time 128→92 min (−30%). — [Mitsubishi Electric Europe (Sep 2025)](https://eu-assets.contentstack.com/v3/assets/blt5412ff9af9aef77f/bltbe31e9f469b74f59/68da2edba414711202284ad7/Virtual_Testing_Real_Results_Why_Digital_Twins_Adoption_Is_Accelerating_Across_Europe_(5).pdf)

### Inferences
- Asset coverage (thousands of SKUs per site) is a bigger cost line than compute for realistic warehouse/manufacturing sims; asset cost per SKU is falling fast with agentic/scan pipelines (~$50–190 now).
- For a warehouse digital twin for robot deployment, a realistic first-project quote is ~$80k–250k with 10–24 weeks delivery, plus ~15–20%/yr upkeep — i.e., services-heavy economics.

### Gaps
- No public price for NVIDIA-partner or Lightwheel custom environments (full scene) per m² or per scene.
- No dated consultancy quote specifically for "Isaac Sim warehouse twin for AMR/humanoid training" (as opposed to IoT/ops twins).
- Big-4 / Accenture digital twin engagement sizes: not found.

---

## 6) Customer acquisition, sales cycles, and gross margin structures

### Takeaway
Industrial/automotive software sells on 6–18-month cycles; only ~30% of industrial pilots historically reach scale (McKinsey) and ~41% of PoCs reach any production (Forrester), though recent AI deals convert better (Menlo: 47% vs 25% for traditional SaaS). Pure software comparables run 74–89% GAAP gross margin (Unity 74%, PTC 84%, Ansys 89%; Applied Intuition ~80% est.), license lines ~96%, while professional services at PTC run ~1–7% gross margin — which is why incumbents push services to partners. A services-heavy synthetic data or digital-twin model should expect blended margins well below software.

### Cited Findings
**Sales cycles and pilot conversion**
- [EST] M: Applied Intuition sales cycles "typically span 6–18 months" given safety validation. — [Sacra](https://sacra.com/c/applied-intuition/)
- [EST/opinion] L: "Enterprise sales cycles for industrial technology average 12–18 months"; of deals reaching POC, only ~5% reach deployment (startup-selling-physical-AI view, derived from IDC/BCG/Maki.vc). — [Deploy95 Substack (Mar 2026)](https://deploy95.substack.com/p/introducing-the-poc-valley)
- [FACT, survey] M [>12mo]: McKinsey 2018 Industry 4.0 survey: average ~8 pilots per company; **only 30% of pilots reach scale**; 85% of companies spend >1 year in pilot mode, 28% >2 years; Global Lighthouse Network (2020): at least 70% of manufacturers "in pilot purgatory". — [McKinsey blog (Oct 2018)](https://www.mckinsey.com/capabilities/operations/our-insights/operations-blog/its-the-last-it-ot-mile-that-matters-in-avoiding-industry-40s-pilot-purgatory); [McKinsey PDF](https://www.mckinsey.com/~/media/McKinsey/Business%20Functions/Operations/Our%20Insights/How%20digital%20manufacturing%20can%20escape%20pilot%20purgatory/Digital-Manufacturing-escaping-pilot-purgatory.pdf); [McKinsey 2020](https://www.mckinsey.com/capabilities/operations/our-insights/preparing-for-the-next-normal-via-digital-manufacturings-scaling-potential)
- [FACT, survey] M [>12mo]: Forrester for PTC/Rockwell/Microsoft (2020, n=300): average 18 PoCs in 2 years; **41% of PoCs reached some production; 16% rolled out enterprise-wide**; only 12% at enterprise scale. — [Forrester/Rockwell PDF](https://literature.rockwellautomation.com/idc/groups/literature/documents/br/tce-br002_-en-p.pdf)
- [FACT, survey] M: Manufacturing IT/OT Trend Report 2025 (cited by Mitsubishi Electric): digital twins — **41% in pilot phase, 20% full integration, 15% in selected areas**. — [Mitsubishi Electric Europe](https://eu-assets.contentstack.com/v3/assets/blt5412ff9af9aef77f/bltbe31e9f469b74f59/68da2edba414711202284ad7/Virtual_Testing_Real_Results_Why_Digital_Twins_Adoption_Is_Accelerating_Across_Europe_(5).pdf)
- [FACT, survey via secondary] M: IDC/Lenovo (Mar 2025): 88% of PoCs didn't reach wide deployment (4 of 33 reached production); MIT NANDA (Jul 2025): 5% of evaluated enterprise GenAI tools reached production; mid-market pilot→full implementation 90 days vs large enterprises ≥9 months; Menlo Ventures (Dec 2025): 47% of AI deals go to production vs 25% for traditional SaaS. — [Exponential Advisory (Oct 2026)](https://exponentialadvisory.io/insights/why-do-deep-tech-pilots-fail-to-convert-into-contracts)
- [FACT, survey via secondary] M: Forrester (cited by Siemens, May 2026): 79% of intralogistics companies rate IT/OT integration high priority; only 36% have implemented. — [LogiSym white paper (Aug 2026)](https://logisym.org/wp-content/uploads/2026/08/LSCMS-WPS1.pdf)

**Gross margins (public comparables)**
| Company (FY) | GAAP GM | Non-GAAP/adj. GM | Segment detail | Source |
|---|---|---|---|---|
| PTC (FY ended 30 Sep 2025) | **84%** (81% FY24) | 86% | License GM **96%**; support & cloud **80%**; professional services **1%** (7% FY24); services revenue $107.3M of $2,739.2M | [FACT] H [borderline 12mo] — [PTC FY25 annual report](https://www.sec.gov/Archives/edgar/data/857005/000110465925124187/tm2526578d2_ars.pdf) |
| Ansys (FY2024, last pre-Synopsys) | **89.0%** | 93.1% | Services 2.8% of revenue ($71.7M of $2,544.8M) | [FACT] H [>12mo] — [Ansys FY24 release](https://www.globenewswire.com/news-release/2025/02/19/3029197/9777/en/ansys-announces-q4-and-fy-2024-financial-results.html/) |
| Unity (FY2025) | **74%** (73% FY24) | 83% adjusted | Revenue $1.85B; includes ads (Grow) and Create | [FACT] H — [Unity 10-K FY25](https://www.sec.gov/Archives/edgar/data/1810806/000181080626000011/unity-20251231.htm) |
| Bentley Systems (FY2025) | not retrieved | – | Services $78.9M of $1,501.8M revenue | [FACT] H — [Bentley 10-K FY25](https://www.sec.gov/Archives/edgar/data/1031308/000103130826000007/bsy-20251231.htm) |
| Applied Intuition (private, 2025) | "at least 80%" (Forbes est.); ~80% (Sacra est.) | – | Sim & testing ≈33% of revenue | [EST] M — [Forbes (Feb 2026)](https://www.forbes.com/sites/iainmartin/2026/02/12/applied-intuition-billionaires-plan-to-bring-self-driving-tech-to-everything-that-moves/); [Sacra](https://sacra.com/research/applied-intuition-at-830m-year/) |

- [CALC] Services share of revenue: PTC 107.3/2,739.2 = **3.9%**; Bentley 78.9/1,501.8 = **5.3%**; Ansys **2.8%**.
- [FACT] H: PTC explicitly states professional services revenue fell because of "our strategy of leveraging partners to deliver services rather than contracting to deliver services ourselves." — [PTC FY25 annual report](https://www.sec.gov/Archives/edgar/data/857005/000110465925124187/tm2526578d2_ars.pdf)
- Applied Intuition revenue disagreement: Bloomberg-reported **$474M (2025) booked revenue**, target >$560M (2026), >$1B (2027), $1.8B (2028) vs Sacra **$830M ARR (2025)** and Forbes ~$800M. Different measures; unaudited. — [Yahoo/Investing.com (Nov 2026)](https://finance.yahoo.com/technology/ai/articles/applied-intuition-talks-raise-1-173653699.html); [TechTimes](https://www.techtimes.com/articles/330520/20261112/applied-intuition-valuation-could-double-30-billion-though-2026-revenue-target-rises-just-19.htm)
- Services-heavy data companies: Appen trailing-12-month revenue $250.38M (to Jun 2026) [FACT] M — [roboticsdatacompanies.com](https://roboticsdatacompanies.com/) [AGG]; gross margin not retrieved. Sama reportedly liquidating (~$1M assets vs $17M liabilities, TIME Nov 2026) — a cautionary data point for labour-heavy data services. [FACT, reported] M — same source.

### Inferences
- A pure-software sim product can target 75–85% GM; a synthetic-data-as-a-service or digital-twin build business will look more like professional services (PTC's services line: 1–7% GM; blended likely 30–60% depending on automation) — this is an inference, not a sourced benchmark.
- Expect 6–18 month cycles with industrial/automotive buyers and a pilot-heavy funnel (30–41% historical conversion); humanoid/AI-native labs likely buy faster (MIT NANDA: mid-market 90 days), but there are only a few dozen of them.

### Gaps
- Bentley, Dassault, Siemens DI Software, Autodesk gross margins not retrieved in this pass.
- Gross margins for services-heavy synthetic data/labeling comps (Appen, Innodata, TaskUs, Scale AI) not retrieved.
- No published CAC/payback data for robotics sim vendors.
- No robotics-sim-specific pilot-to-production conversion statistic found.

---

## 7) Willingness to pay by segment

### Takeaway
WTP is highest in AV (proven: Applied Intuition ~$474M revenue, 18 of top 20 OEMs; seven-figure Parallel Domain contracts) and among frontier humanoid/robot-FM labs for **data** (teleop up to $450–1,200/hr list; data vendors at $50–100M+ run-rates), while their WTP for **sim software licenses** is suppressed by free NVIDIA tooling. Industrial integrators pay established €4k–25k/seat/yr for OLP/virtual commissioning, and SEA buyers are price-sensitive with software a small slice (~12% in Vietnam) of automation spend. Academia pays near zero (free EDU tiers).

### Cited Findings
**Autonomous vehicles**
- [FACT, reported] M: Applied Intuition serves **18 of top 20 global automakers** and DoD programs; licenses priced by engineering seats, simulation workload scale, and modules. — [Applied Intuition 2025 review](https://www.appliedintuition.com/blog/2025-year-in-review); [Sacra](https://sacra.com/c/applied-intuition/)
- [FACT, reported] M: Applied 2025 revenue $474M (Bloomberg) / ~$800–830M ARR (Forbes/Sacra estimates); in talks at ~$30B valuation (Nov 2026). — [Yahoo/Investing.com](https://finance.yahoo.com/technology/ai/articles/applied-intuition-talks-raise-1-173653699.html)
- [FACT, reported] L: Parallel Domain customers paying seven figures a year. — [roboticsdatacompanies.com](https://roboticsdatacompanies.com/) [AGG]
- [EST] M: AV sim market ~$1.05–2.45B (2025); top-5 vendors 37% share. — see Section 1d.

**Humanoid / robot foundation model labs**
- [FACT] M: Wages they pay data operators: PI $25/hr, Figure $32/hr, 1X $28–46/hr, Tesla $25.25–48/hr. — [RobotTraining.jobs](https://robottraining.jobs/research/robot-training-data-prices) [AGG]
- [FACT, company-stated] M: Data vendors' revenue: Mecka $100M+ ARR run-rate; Humyn Labs $50M+ annualised; Scale 1,000+ demo hours/day. — [roboticsdatacompanies.com](https://roboticsdatacompanies.com/) [AGG]
- [FACT] M: Capital pools: VC Maps 172 humanoid-ecosystem companies, $24.6B raised; top valuations Figure $39B, Skild AI $14B, Physical Intelligence $11B; "Simulation & Training" companies raised $1B (4%) vs OEMs 60%. — [VC Maps](https://vcmaps.com/maps/humanoid-robotics) [AGG]. PitchBook: $50.4B robotics & physical AI VC through Q3 2026. — [PitchBook](https://pitchbook.com/news/reports/q3-2026-robotics-physical-ai-report-welcome-to-wall-e-street)
- [FACT] H: Their sim stack is free for internal R&D (Isaac Sim/Lab Apache 2.0; MuJoCo free; Omniverse free since May 2026 per NVIDIA docs). — [Isaac Sim FAQ](https://docs.isaacsim.omniverse.nvidia.com/latest/common/license-faq.html); [Omniverse Licensing](https://docs.omniverse.nvidia.com/ov/latest/common/NVIDIA_Omniverse_License_Agreement.html)
- [FACT] M: Lightwheel (sim assets/data) raised $296M Series A; Genesis AI $605M; Antioch $40.5M; Flexion $57.4M — investors expect labs to pay for sim-ready data/environments rather than simulator licenses. — [VC Maps](https://vcmaps.com/maps/humanoid-robotics) [AGG]

**AMR / industrial integrators (incl. Southeast Asia)**
- [FACT] H: Seat prices integrators already pay: Process Simulate X €10.1k–21.6k/user/yr; Plant Simulation X €4.9k–24.2k; Visual Components Premium €13k/yr; RoboDK $3,995 perpetual. — see Section 2.
- [EST/vendor claims] M [>12mo]: Virtual commissioning can reduce deployment times by 60% (vendor claim cited by ABI); ABB claims up to 90% less commissioning time (vendor figure); Siemens/Estun: 30% less onsite VC time, 20% lower costs. — [ABI press](https://www.abiresearch.com/press/rapid-prototyping-training-and-product-testing-drive-a-us14-billion-robotics-simulation-software-market-by-2030); [Tech for Industry Show](https://www.techforindustryshow.com/en/articles/a42eb997-187f-4319-956e-81e7b201b0a9/robot-simulation-software-offline-programming-industrial-solutions-compared-and-free-options)
- [EST] M: Southeast Asia warehouse automation **$0.81B (2025) → $1.63B (2031), 12.36% CAGR** (Mordor); Indonesia 28.63% share; mobile robots 29.76% ($0.24B); AMRs cost $30k–50k per unit; Singapore IMDA co-funds **up to 50% of AMR fleet-orchestration software**. — [Mordor SEA](https://www.mordorintelligence.com/industry-reports/south-east-asia-warehouse-automation-market)
- [EST] M: Ken Research: Vietnam warehouse automation $256M (2025) → $412M (2032), 7.03%; **software & controls ~12.0% of revenue (2025) → 17.2% (2032)**; blended ASP ~$0.692M per deployment-equivalent; 370 deployments (2025); modeled 2025 sizes Indonesia $261M, Vietnam $256M, Thailand $135M, Malaysia $115M, Philippines $70M. — [Ken Research Vietnam](https://www.kenresearch.com/vietnam-warehouse-automation-market)
- [FACT/practitioner] M: Thailand 2025–26 paid prices: SLAM AMR ฿1.5–3.5M/unit; goods-to-person AMR ฿2.8–4.5M; fleet management software ฿0.8–1.5M/system; WMS integration ฿0.5–1.5M; 4–6 unit fleet ฿8–14M first year; Bang Pa-in 3PL case: 6 Geek+ P800 AMRs, ฿18.5M total, 31-month payback. — [Youshouldautomatethat (May 2026)](https://youshouldautomatethat.tech/en/blog/warehouse-robot-thailand-2026/)
- [FACT/practitioner] M: Chinese AMR vendors in ASEAN priced 40–60% below Western equivalents ($25k–45k/unit); WMS/ERP integration left to buyer/SI, adding ~20–40% to project cost. — [ASEAN Machine (Aug 2026)](https://www.aseanmachine.com/en/news/agv-amr-warehouse-robots-asean)
- [EST] L–M: ASEAN minimum wages up 15–25% in three years; automation payback compressed from 5–7 years to 3–4 years. — [LogiSym white paper (Aug 2026)](https://logisym.org/wp-content/uploads/2026/08/LSCMS-WPS1.pdf)
- [FACT] M: Regional DT activity: DHL & Tetra Pak digital twin warehouse (Apr 2026); Jabil AI logistics hub with digital twin in Penang (Jul 2026); Maersk 1.1M sq ft automated DC in Singapore (Mar 2026). — [Mordor APAC](https://www.mordorintelligence.com/industry-reports/asia-pacific-warehouse-automation-market)
- [FACT] M: Southeast Asia captured only **$22M across 5 rounds** of humanoid/physical-AI funding since 2020 (vs Singapore $828M per a different tracker — definitional differences). — [HumanoidMegaHub funding](https://www.humanoidmegahub.com/reports/funding?period=all); [HumanoidMegaHub countries](https://www.humanoidmegahub.com/reports/countries) [AGG, conflicting]

**Academic research**
- [FACT] H: NVIDIA Omniverse Enterprise free for education/research (support extra); AI Enterprise EDU $1,125/GPU/yr. — [nvidia.com](https://www.nvidia.com/en-us/omniverse/enterprise.md); [NVIDIA pricing guide](https://docs.nvidia.com/ai-enterprise/planning-resource/licensing-guide/latest/pricing.html)
- [FACT] H/M: RoboDK education $145/yr; Duality EDU $20/month; Webots/MuJoCo/Gazebo free; CoppeliaSim Edu free. — [RoboDK](https://robodk.com/pricing); [Bifrost](https://www.bifrost.ai/blog/synthetic-data-platforms-compared/); [Guideflow](https://www.guideflow.com/blog/robotic-simulation-software)

### Inferences
- Segment ranking by WTP for a sim/synthetic-data offering (inference): (1) AV/ADAS programs and defense (proven seven-figure contracts); (2) frontier humanoid/robot-FM labs, mainly for data, assets, and evaluation rather than licenses; (3) industrial end users/integrators for virtual commissioning tied to capex projects (€10k–25k/seat or $80k–250k projects); (4) SEA integrators: low software budgets (~12% of automation spend in Vietnam; AMR fleet budgets ฿8–14M ≈ low hundreds of thousands USD), so sim must be bundled as a project-risk-reduction service or subsidized (Singapore IMDA 50%); (5) academia ≈ zero.
- In SEA, the pain is integration (20–40% of project cost) and payback (31 months in the Thai case); a sim offering that de-risks layout/throughput before purchase (like the Yalantis 3PL case) maps to that pain better than an RL training tool.

### Gaps
- No survey data on robotics companies' annual sim tooling budgets by segment.
- No SEA-specific data on digital twin/sim software spending or integrator margins.
- Defense sim WTP (Duality XM30, Applied defense) not quantified.
- No direct data on humanoid labs' spend on synthetic data vendors (vs internal NVIDIA-tool pipelines).
