# Persona 3: Head of Robot Learning / Evaluation lead

*Champion and daily user. Analysis unless cited [Opinion, M].*

## Who they are

Leads robot learning, policy evaluation or ML infrastructure. Owns the decision "which checkpoint ships". In late 2026 many companies were hiring for exactly this: Maven (sim-to-real correlation owner), genki, Apptronik ($285k–340k ML infrastructure), Embo and XDOF ([report §4](../../report/robotics-simulation-market-report.md#4-unit-economics)). This is the persona that says "evaluation is the bottleneck."

## What they're measured on

- Checkpoint decisions that hold up in the real world
- Regressions caught before release
- Iteration speed: time from training run to a trusted verdict
- Statistical confidence in reported numbers

## Pains and triggers

| Pain | Evidence | Trigger |
|---|---|---|
| Real eval is slow and costly | One OpenVLA eval needed 2,500+ rollouts and 100+ human hours ([AutoEval](https://arxiv.org/html/2503.24278v2)) [>12mo]; 1X says one humanoid policy eval takes "days to weeks" ([1X](https://www.1x.tech/1x-world-model.pdf)) [>12mo] | A release backlog of checkpoints |
| Small samples mislead | 50 rollouts leave 20–30 point confidence intervals ([TRI](https://toyotaresearchinstitute.github.io/lbm1/)) [>12mo] | A shipped checkpoint that underperformed |
| Sim benchmarks stopped tracking reality | SIMPLER Pearson 0.92 → ~0.40 on 2026 VLAs ([arXiv 2606.10366](https://arxiv.org/html/2606.10366v1)) | Moving to a new policy family |
| Tabletop benchmarks are saturating | Paxton: hard to get a good signal ([Substack](https://itcanthink.substack.com/p/robotics-evaluation-is-changing-fast)) | Leaderboard numbers that no longer separate models |
| Lab results don't transfer to sites | Dyna: ~100% in-house vs 46% / 87% on site ([Dyna-2](https://www.dyna.co/dyna-2)) | A field regression traced to a site condition |

## What they believe about simulation

- Sophisticated and sceptical; they've read SIMPLER, PolaRiS and the Veo evaluator papers ([report §6](../../report/robotics-simulation-market-report.md#6-arxiv-and-research-papers)).
- Believe sim is good for **ranking**, weak for **absolute** success rates. Agree with them.
- Wary of world-model evaluators: optimistic bias and hallucinations ([MiraBench](https://arxiv.org/html/2605.29360)).

## Message

**"Know which checkpoint wins on the real floor. We build twins of your tasks, measure how well they predict your real results, and keep re-measuring as your policies change."**

Supporting points:

1. **Correlation as a reported metric:** Pearson, MMRV and confidence intervals per task, not a marketing claim.
2. **Failure cases, not just success rates:** agent-built scenarios from your own incidents; traces showing where a run diverged ([Trekion Eval](https://trekion.ai/products/eval)).
3. **Fewer real trials:** use sim to pre-screen, keep a small budget of paired real rollouts to stay honest.
4. **Statistically powered:** sequential testing in the spirit of TRI's STEP ([TRI](https://medium.com/toyotaresearch/statistical-thinking-for-robot-policy-evaluation-from-rigorous-a-b-testing-to-effective-0ae886fbd68d)).

## Proof to show

- A correlation report on open checkpoints (e.g. π0 or GR00T N1.x) in a PolaRiS-style twin. PolaRiS reached r = 0.98 from a phone-video scan ([RSS 2026](https://doi.org/10.15607/rss.2026.xxii.062)).
- A replayed field failure with a step-by-step trace.

## Discovery questions

1. How do you decide a checkpoint is ready today? How many real trials does that take?
2. When did a sim result last disagree with the real result? What happened?
3. Do you track sim-to-real correlation as a metric? Per task?
4. What happens to a failure seen at a customer site? Does it become a test?
5. Who else signs off on a release?

## Objections

| Objection | Response |
|---|---|
| "We built our own harness." | Most labs have. What's usually missing is the twin of the customer site and continuous correlation tracking. We plug into your harness. |
| "World models will do this cheaper." | Use them as a cheap pre-screen; RoboWorld replicated the RoboArena leaderboard for ~100 H100-hours ([arXiv 2607.01060](https://arxiv.org/html/2607.01060v4)). For contact-rich failures, physics twins are still more faithful. |
| "Lightwheel / Bifrost / Isaac Lab-Arena already do this." | See the [battlecards](../03-competitive-battlecards.md). Ask each for correlation results on your tasks. |

## Close and next step

Make them the champion: co-design the pass criteria and the correlation target, then let them present the result to the CTO. Offer to publish a joint correlation study if it helps their team's profile.
