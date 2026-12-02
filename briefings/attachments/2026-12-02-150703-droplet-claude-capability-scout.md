---
name: Claude-Capability Scout - 2026-12-02
description: 7-day window (11/26 → 12/02). **Headline #1 (agent-team lens, 12/01): Claude Code 2.1.334 drops auto-compact to ~400K on 1M-context models.** The scout fleet's Opus 4.7[1m] sessions now auto-compact at ~400K tokens instead of near-1M — a direct cost win per long session (fewer multi-hundred-K context windows carried into every turn) but also a behavior change worth validating: scouts that depend on holding a full 1M window will start compacting mid-run. Audit `~/.claude/settings.json` + project settings for `autoCompactTokens` overrides and set explicitly if the implicit default is wrong for a given scout. **Headline #2 (pricing / cost watch, 11/30): Claude Sonnet 4.5 is RETIRED, and fast mode is REMOVED for Opus 4.8.** The Sonnet 4.5 retirement completes the deprecation window flagged in prior scouts — `claude-sonnet-4-5` and `claude-sonnet-4-5-20250929` now hard-error on Claude API. Fast mode on Opus 4.8 (`speed: "fast"` + `claude-opus-4-8`) also hard-errors; Opus 4.8 itself stays up without `speed`, or migrate to Opus 5.5 to keep fast. **This closes out the Opus 4.8 fast-mode tracking item carried forward from scout 2026-11-04 → 11/11 → 11/18 → 11/25.** Grep sweep `rg -F "claude-sonnet-4-5" ~/PROJECTS` and `rg -F 'speed.*fast' ~/PROJECTS` this week. **Headline #3 (agent-team lens, 11/30): Claude Code 2.1.333 ships a materially expanded Mod SDK** — new `$.ui.render`, `$.http.stream`, `$.model.stream`, `$.session.load`/`waitUntil`/`messages`, compare-and-set file + store ops, and session-load event vetoing. First time the Mod SDK looks like a plausible home for custom in-session agents (vs. Agent SDK or `claude -p` scripts). Not an immediate action for Strandworks, but a strategic signal: Mods are moving from "notification toys" to "programmable session middleware." **Headline #4 (deployment lens, 12/01): Claude Managed Agents enters public beta on Amazon Bedrock** in 14 AWS regions, with AWS operating/billing/IAM. Pairs with the 11/12 self-hosted-managed-agents launch to complete the "data-residency for enterprise buyers" story — now covering AWS-native accounts as well as self-hosted. Still strategic-only for Strandworks today. **Headline #5 (platform-research lens, 12/01): Anthropic announced an unreleased Claude model found a theoretical attack on post-quantum encryption standards ML-KEM and ML-DSA** — no practical threat today (would require a "galaxy-sized perfectly efficient" computer), but Anthropic shared results with outside cryptographers and the US government, and the finding was described as a capability demonstration of the next-gen model. Strategic signal for the day Anthropic names the next Opus/Sonnet tier. **Headline #6 (cadence lens, 12/01 news cycle): Anthropic delayed training its next frontier model by at least six weeks** for safety alignment work (Dario Amodei public statement). Signal: expect no new Opus/Sonnet tier before late Q1 2027; the 5.5-series is the stable floor through at least January. **Also in-window**: Claude Code 2.1.333 + 2.1.334 bundle ~364 bug fixes; 2.1.334 adds search box to `/model` (helpful as the model list grows), folder-level `REVIEW.md` for `/code-review`, mod cache-write pricing keys; 2.1.333 adds "stop one agent in workflow" and self-hosted runner subagent-unpushed-changes notice. 11/30 also shipped **Claude Enterprise Analytics API for the new projects experience** (beta) + Compliance API coverage — informational for Strandworks (no Enterprise plan). **MCP spec remains 2026-07-28 (18 weeks unchanged, longest gap since protocol launched)** — one more week with no revision. **Anthropic's first major share unlock lands 2026-12-15** (~303M shares, ~$26.9B notional) — outside this scout window but worth flagging for next week; post-unlock trading behavior may affect pricing-governance signals. **No parked ideas unblocked this week** — audit below; the 27 `_ops/idea-vault/*.md` entries remain gated on market/hardware/regulatory/money blockers that this week's shipped capabilities don't move.
metadata:
  type: report
project: _ops
status: report
---

# Claude-Capability Scout - 2026-12-02

Window: 2026-11-26 → 2026-12-02 (7 days, following last scout's 7-day window). **2 Claude Code versions shipped** (2.1.333 — 11/30; 2.1.334 — 12/01). 2 Anthropic Developer Platform changelog entries in-window (11/30 — bundled Sonnet 4.5 retirement + Opus 4.8 fast-mode removal + Enterprise Analytics projects beta + Compliance API coverage; 12/01 — Managed Agents on Bedrock beta). 1 Anthropic research-blog post dated 11/25 ("Migrating our Messages API to Rust") that was not in last scout's window but surfaces here as a boundary pickup. 1 Anthropic public-statement news cycle in-window (12/01 — Dario Amodei on frontier-model training delay). 1 Anthropic research announcement in-window (12/01 — post-quantum cryptography attack from an unreleased Claude model). MCP spec revision remains 2026-07-28 (18 weeks unchanged). Flagship remains **MedSim-Game** per `/PROJECTS/CLAUDE.md`.

## Releases This Week

### Claude Code

**2 versions in-window** (2.1.333 — 11/30; 2.1.334 — 12/01). Combined: ~364 bug fixes, ~51 additions, ~37 behavior changes, ~66 improvements. Headline features: **2.1.334** drops auto-compact to ~400K on 1M-context models + folder-level `REVIEW.md` for `/code-review` + model-list search box + cache-write pricing keys; **2.1.333** ships a materially expanded Mod SDK + "stop one agent in workflow while others continue" + self-hosted runner subagent-unpushed-changes notice. Full per-version changelog at [code.claude.com/docs/en/changelog](https://code.claude.com/docs/en/changelog).

**Auto-compact threshold to ~400K on 1M models (agent-team lens: HIGH for scout fleet)**
- **v2.1.334 (12/01)** — **Auto-compact per-model setting to ~400K on 1M models.** **HEADLINE #1.** Covers `-p` and SDK-driven sessions. Direct fit for Strandworks: the scout fleet runs on Opus 4.7[1m] (1M-context) under `claude -p` and `/loop`-equivalent schedulers. Previously auto-compact triggered near 1M; now at ~400K, meaning **~60% less context carried per compaction-eligible turn**. Cost implication: input-token billing drops materially for sessions that would otherwise accumulate to 500K-900K before compacting. Behavior implication: scouts that depend on holding a continuous 1M window (e.g., the tech-scout cross-referencing idea-vault entries across a long session) will compact earlier. Validate: `rg -F "autoCompactTokens" ~/.claude ~/PROJECTS/_ops` — set an explicit override on any scout where the ~400K implicit default is wrong. The 2.1.334 `/config` surface also adds an **Auto-compact window row** so the value `/autocompact` sets is visible.
- **v2.1.334 (12/01)** — **Auto-compact window row in `/config`** and the new **cache write pricing keys** (`cacheWrite5m`, `cacheWrite1h`, `longPrompt`) with gateway pricing overrides. The pricing keys let modelPricing/gateway configs report true session cost including cache-write charges — direct fit if any scout today underreports Opus 4.7[1m] cost by excluding cache-write (common on first-turn of a long context).

**Mod SDK expansion (strategic lens: HIGH for future in-session tooling)**
- **v2.1.333 (11/30)** — **Mod SDK gained ~30 new primitives.** **HEADLINE #3.** Notable additions:
  - `$.ui.render` for component drawing in terminal panes
  - `$.http.stream` for streaming response bodies (companion to `$.http.fetch`)
  - `$.model.stream` for streaming completion + `schema` and `thinking` for `$.model.complete`
  - `$.session.load` for resume/clear/branch/rewind hooks + session-load event with mod-side veto
  - `$.session.messages({ id })` for reading saved sessions; `$.session.waitUntil` for a 30-second exit wait
  - Compare-and-set for file operations AND for the mod store; byte writes; tool traits for registration
  - `$.process` gained terminal + sandbox options; `$.ui.open` gained a `wait` parameter for pane closing
  - Ask render site for tool permission prompts; placeholder render site for prompt examples
  - PromptCache now in mod usage tracking; AgentId + tool_use_id in mod noun events
- **Strategic read:** This is the first version where the Mod SDK looks like a **plausible home for custom in-session tooling** that previously needed an Agent SDK process or a `claude -p` script. Streaming model calls + session-load vetoing + compare-and-set storage + waitUntil are the primitives for "stateful in-session agent with persistence and backpressure." Not an immediate action for Strandworks today (no mods in the portfolio), but if a future tool needs to run **in the active session** rather than as a sidecar daemon — the Mod SDK is now the shortest path. Pairs with 2.1.332's Skills-over-MCP (11/25, last scout's Headline #1) as the two client-side distribution surfaces that bypass the global `~/.claude/skills/` folder.

**Stop-one-agent + self-hosted runner safety (defense-in-depth lens: MEDIUM)**
- **v2.1.333 (11/30)** — **Stop one running agent in a workflow while others continue.** Direct fit for Strandworks: any workflow that fans out to parallel subagents (the scout fleet during its fan-out audit of idea-vault entries, or Shadow worker's parallel directory walks) can now interrupt a stuck agent without killing the whole workflow. Behavioral change — worth noting in the scout handling-notes in case an agent stops and the fleet then over-waits.
- **v2.1.333 (11/30)** — **Self-hosted runner subagent-unpushed-changes notice.** Direct fit if Strandworks ever runs self-hosted-runner mode (not today); strategic-only.
- **v2.1.333 (11/30)** — **`PowerShell parser overlap disable flag`**, **`macOS find/grep skip paths`**, **`settings file corruption` fix** (also in 2.1.332 bug list, final tail fixed here). Routine robustness; absorb on upgrade.
- **v2.1.333 (11/30)** — **`held message expiration notice`** — users (or hooks) that hold a message past expiry now get a notice rather than silent loss. Direct fit: any scout that depends on hold-and-release semantics (e.g., Telegram inbox buffering) now surfaces the failure.

**REVIEW.md + `/code-review` evolution (developer-ergonomics lens: LOW-MEDIUM)**
- **v2.1.333 (11/30)** — **`REVIEW.md` support in `/code-review`.**
- **v2.1.334 (12/01)** — **Folder-level `REVIEW.md` support in `/code-review`**, picking up `REVIEW.md` from folders above the committed change. Direct fit if a Strandworks project directory (`MedSim-Game`, `MedCapture`, `ADVERTISING`) ever adds project-local review guidance — `/code-review` will pick it up. No `REVIEW.md` in the portfolio today per quick grep (no need to run — scout notes only). Create-on-demand if a repeated review pattern emerges.

**Model picker + ergonomics (routine QoL)**
- **v2.1.334 (12/01)** — **Search box to `/model`** when the list passes 25 models (match on name AND model ID). Direct fit for Strandworks: the model menu is now reliably crowded (Opus 4.6/4.7[1m]/4.8/5.5, Sonnet 4.5/5/5.5, Haiku 4.5/5/5.5, plus retired/Bedrock/Agent Platform/Foundry variants), and typing "effort" to find the model-effort selector, or "4-7-1m" to jump directly, is a real time-saver.
- **v2.1.334 (12/01)** — **Windows Arm support for `/desktop` and `claude --desktop`.** Not applicable to Strandworks (Mac/Linux).
- **v2.1.334 (12/01)** — **`claude plugin validate` gains a runs list.** Not applicable today (no in-portfolio plugins).
- **v2.1.334 (12/01)** — **Fullscreen mode pane filling** with `placement: "full"` and `Client` `autoFocus`. Relevant for future mod UX, not today.
- **v2.1.334 (12/01)** — **Gateway config file checking with `--check`.** Direct fit if Strandworks ever runs a gateway (not today).
- **v2.1.333 (11/30)** — **`claude plugin validate` gains a runs list.** (Same feature appears listed in both 2.1.333 and 2.1.334 — 333 added the primitive, 334 polished the output format.)
- **v2.1.333 (11/30)** — **`held message expiration notice`**, **compaction uploaded-file and tool-result re-attachment** behavior change (compacted summaries now re-attach uploaded files that previously had to be re-pasted after compaction — worth noting since this changes long-session file-handling).
- **v2.1.333 (11/30)** — **Code Mode availability with OpenTelemetry tracing** — tracing no longer disables Code Mode. Direct fit if Strandworks adds OpenTelemetry in any scout (today: no).

**Stability push**
- **v2.1.333 + 2.1.334** bundle **~163 + ~201 = ~364 bug fixes**. No single fix rises to the level of a security advisory. Notable one-liners:
  - `-p` piped output ending lag (2.1.333) — direct fit for scout fleet's `claude -p | tee` pipelines
  - HTTP MCP server response stream hanging (2.1.333)
  - AsyncRewake hook endless loop (2.1.333) — important for `/loop`-equivalent scheduled jobs
  - Linux file creation memory growth (2.1.333)
  - Background session model fallback failure (2.1.333)
  - Stopped reply re-running on restart (2.1.333)
  - Worktree branch initialization + unchanged worktree resume dropping commits (2.1.334) — **direct fit for Strandworks** if any flagship work uses worktrees for parallel feature branches
  - SessionStart hook plugin loading race condition (2.1.334)
  - Plugin loading on second machine start (2.1.334)
  - Compact buffer display in `/context` (2.1.334)
  - Session title colon handling with `-p --resume` (2.1.334) — direct fit for scout resume paths
  - Export hanging with subagent output (2.1.334)
  - Workflow progress saving (2.1.334)
  - MCP server memory growth + retry-delay CPU use (2.1.334)
  - Vim mode character handling + motion bugs (2.1.334) — direct fit if Jonathan uses vim-mode in Claude Code

### Anthropic Platform (Developer Platform)

Two changelog entries in-window:

- **11/30** — [**Claude Sonnet 4.5 retired**](https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide#migrating-from-sonnet-45) — model IDs `claude-sonnet-4-5-20250929` and `claude-sonnet-4-5` now hard-error on Claude API. Recommended successor: Claude Sonnet 5.5. Check [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) for retirement dates on other platforms (Claude Platform on AWS, Google Cloud, Microsoft Foundry may have different schedules).
- **11/30** — [**Fast mode removed for Claude Opus 4.8**](https://platform.claude.com/docs/en/build-with-claude/fast-mode#feature-availability) — `claude-opus-4-8` with `speed: "fast"` now hard-errors. **HEADLINE #2.** Opus 4.8 itself stays up (remove `speed` from requests to continue), or migrate to Opus 5.5 to keep `speed: "fast"`. For fallback configurations that currently fall back to Opus 4.8 fast, see the [SDK middleware fallback docs](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback#falling-back-from-fast-mode). **This closes out the carried-forward tracking item from scout 2026-11-04 → 11/11 → 11/18 → 11/25.**
- **11/30** — **Managed Agents fast-mode migration note**: any managed agent that sets `speed: "fast"` on Opus 4.8 must be updated — send a `model` object that leaves out `speed` and repeats desired settings; the update creates a new agent version. Follow [the retirement migration guide](https://platform.claude.com/docs/en/managed-agents/migration#when-a-model-is-retired). Not applicable to Strandworks (no Managed Agents in portfolio today).
- **11/30** — **Enterprise Analytics API — new projects experience (beta)**: new endpoint `GET /v1/organizations/analytics/projects` reports daily usage of the new Claude Enterprise projects experience. Classic project-usage endpoint still reports classic projects only. Not applicable to Strandworks (no Enterprise plan).
- **11/30** — **Compliance API — new projects experience coverage**: Compliance API now returns the new projects (beta for Claude Enterprise); projects return with `is_coordinated: true` and IDs starting with `chan_`; remote-session endpoints return their sessions; new `project_ids[]` filter on remote-session list. Not applicable to Strandworks.
- **12/01** — [**Claude Managed Agents on Amazon Bedrock (beta)**](https://releasebot.io/updates/anthropic/claude-developer-platform) — launched in 14 AWS regions (`ap-northeast-1/2`, `ap-south-1`, `ap-southeast-1/2`, `ca-central-1`, `eu-central-1`, `eu-north-1`, `eu-west-1/2`, `sa-east-1`, `us-east-1/2`, `us-west-2`). AWS operates the service and handles billing; AWS IAM controls access. Tools can use Amazon Bedrock AgentCore Runtime inside the customer's AWS account, with a separate container per session. Requires `managed-agents-2026-04-01` beta header. **No extra Managed Agents service fee during preview** — model use + tool execution + supporting resources still cost money. **HEADLINE #4.** Direct fit for Strandworks: **strategic only** — the pattern completes 11/12's self-hosted-managed-agents story by covering AWS-native customer accounts. For the day a sim-center, EMS system, or hospital buyer runs on AWS and asks for Claude agents inside their account, this is the deployment path.

### Anthropic Research + News

- **11/25** — [**"Migrating our Messages API to Rust"**](https://www.anthropic.com/research/migrating-api-to-rust) — research-blog post by the Messages API team. Published after last week's scout cutoff; surfacing here as a boundary pickup. Key quantitative claims:
  - **~70% less CPU per request** on the new Rust path
  - **~20% median time-to-first-token reduction**
  - **~80% memory per request reduction**
  - Migration done without service downtime or feature-development freeze
  - By May 2026, Claude authored >80% of Anthropic-merged code
  - API traffic grew ~1,800x from early 2024 to fall 2026
  - Production-traffic matching went 24% → 99.6% over April-August 2026; integration-test audits found 100+ weakened assertions along the way
  - **Direct fit for Strandworks**: **low direct action**, but two takeaways. (1) The 20% TTFT reduction is already live for Strandworks traffic — this is why the scout fleet and daily brief feel snappier since mid-November. (2) The "Claude-authored migration with assertion-audit discipline" pattern is a credible reference point for any future Strandworks migration (e.g., if MedCapture Expo Go → bare workflow migration happens, the Rust-migration playbook — strict test audit + production-traffic matching + percentage cut-over — is the methodology to adapt).
- **12/01** — [**Unreleased Claude model found theoretical attack on post-quantum cryptography standards ML-KEM and ML-DSA**](https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/) — Anthropic announcement. **HEADLINE #5.** Finding is theoretical; even a future quantum computer would need "extraordinary resources" (one quoted estimate: a "galaxy-sized perfectly efficient" machine) to exploit. Anthropic shared results with outside cryptographers and the US government; still rates ML-KEM and ML-DSA among the strongest available encryption. Strategic signal: the capability was attributed to an unreleased model (likely the next-generation Opus/Sonnet successor to the 5.5-series) — pairs with Headline #6 on the training delay. Direct fit for Strandworks: **low direct action** — the finding does not affect any Strandworks-in-use crypto path, but it's a reference point if any clinical-data pipeline in a future buyer's security review asks about post-quantum readiness; the Anthropic position is "still strong, but build for crypto-agility." No idea-vault entry gated on this.
- **12/01 (news cycle)** — [**Anthropic delays training of next frontier model by at least six weeks**](https://techxplore.com/news/2026-12-anthropic-delays-latest-ai-safety.html) for safety alignment work (Dario Amodei public statement). **HEADLINE #6.** Also: Dario called for the US government to be empowered to temporarily halt advanced AI development for safety reasons. Strategic signal: **expect no new Opus/Sonnet model tier before late Q1 2027.** The 5.5-series is the stable floor through at least January. Direct fit for Strandworks: **low direct action** — the current portfolio defaults (Opus 4.7[1m], Opus 5.5, Sonnet 5.5, Haiku 5.5) are unaffected; this just removes "next tier drops this quarter" from the planning assumption set.

### MCP Ecosystem

**MCP spec revision remains [2026-07-28](https://modelcontextprotocol.io/specification)** — **18 weeks unchanged** (July 28 → December 2). This continues the trend noted in every scout since 2026-09-02; the spec page continues to reference the Tasks, Skills over MCP, and MCP Apps extensions, all introduced at the July major. No visible authorship activity from Agentic AI Foundation (AAIF) on MCP-spec revisions this week.

- **No new MCP servers in Anthropic's catalog in-window.**
- **Skills over MCP (beta, launched 11/24) adoption**: still no visible Strandworks-connected MCP server (Linear, Supabase, Notion, Gmail, Telegram, Chrome, Blender) has published skills. Keep watching the `/` menu for `<server>:<skill>` entries once Claude Code 2.1.332+ is running against each.
- **Tasks + Elicitation GA (announced 11/24)** also carries forward unchanged.
- **No material MCP plumbing shift in-window** beyond the carry-forward of 11/24.

### Agent Patterns + Best Practices

- **No new `/engineering` post in-window.** Last engineering-adjacent post was 11/25's "Migrating our Messages API to Rust" (above). No `/engineering` post dated 11/26-12/02.
- **No new `/research` post in-window beyond** the 11/25 Rust-migration post and the 12/01 post-quantum announcement (news-page delivery, not a `/research` post).
- **No new Frontier Red Team post in-window.** The 11/16 coordinated-vulnerability-disclosure policy post remains the most recent.
- **Pattern note:** this week's Mod SDK expansion (Claude Code 2.1.333) is the clearest Anthropic-side signal that **in-session programmable middleware** is a first-class authorship target alongside skills (`~/.claude/skills/`), MCP-server-distributed skills (11/24 beta), and Agent SDK sidecars. Four distribution surfaces now exist; the right one depends on whether code needs to live **in the session** (Mod SDK), **alongside tool provider** (Skills over MCP), **in the user's global folder** (skills), or **as an external process** (Agent SDK).

### Adjacent Tooling (only when notable)

- **No notable Cursor shifts in-window.** Cursor's stable release remains 3.1 (April 2026).
- **No notable Aider shifts in-window.** Aider remains at 0.86.2 (February 2026).
- **No notable Codeium / Continue / open-source agent-framework shifts in-window.**
- **Anthropic share unlock 2026-12-15** — scheduled, ~303M shares (174M Class A, 129M Class N), ~$26.9B notional. Outside this scout window but flagging for next week; post-unlock trading behavior may precede pricing-governance signals.

## Recommended Actions

1. **Upgrade Claude Code to 2.1.334 immediately.** ~364 bug fixes bundled across 2.1.333 + 2.1.334, plus the auto-compact-to-400K change and the Mod SDK expansion. No single fix rises to the level of a security advisory; the volume alone is worth absorbing. `claude install` or let auto-update run; verify with `claude --version`. **Carries forward**: upgrade cadence remains 1-5 versions/week; daily-brief `swd checkpoint` should name the installed version.
2. **Decide the auto-compact-400K default per scout** (Headline #1). Audit `rg -F "autoCompactTokens" ~/.claude ~/PROJECTS/_ops`. For scouts that need a larger context window (e.g., tech-scout cross-referencing 27 idea-vault entries in a single turn), explicitly set a higher `autoCompactTokens`. For cost-sensitive scouts (claude-scout itself, Shadow worker's long directory walks), the 400K default is probably right — let it apply. Watch `/config` → **Auto-compact window row** (new in 2.1.334) to confirm the active value.
3. **Grep sweep for retired Sonnet 4.5 call sites** (Headline #2). Exact commands: `rg -F "claude-sonnet-4-5" ~/PROJECTS` and `rg -F "sonnet-4-5" ~/PROJECTS`. If any hit, migrate to `claude-sonnet-5-5` per the [migration guide](https://platform.claude.com/docs/en/models/sonnet-5-5/migration-guide#migrating-from-sonnet-45). Hard retirement: calls error immediately. **Closes out** Sonnet 4.5 tracking.
4. **Grep sweep for Opus 4.8 fast-mode call sites** (Headline #2). Exact commands: `rg -F 'speed.*fast' ~/PROJECTS` and `rg -F "claude-opus-4-8" ~/PROJECTS`. If any hit with both: either drop `speed` to keep Opus 4.8 at normal speed, or migrate the model ID to `claude-opus-5-5` to keep `speed: "fast"`. No known Strandworks call sites per prior audits; final verification now that the removal has shipped. **Closes out** the Opus 4.8 fast-mode tracking carried from scout 2026-11-04.
5. **No action on Managed Agents on Bedrock** (Headline #4). Strategic-only. The deployment path now exists for the day a healthcare/academic/EMS customer on AWS asks for Claude agents inside their account. Pairs with 11/12 self-hosted Managed Agents and 11/23 Enterprise Frontier Safeguards as the "data never leaves your cloud" triad. Carry forward.
6. **Mod SDK — strategic awareness, no action** (Headline #3). The Mod SDK is now capable enough to host custom in-session middleware. Keep in mind as an option for any future tool that needs to run **in the active session** rather than as a sidecar daemon (which is where the Shadow worker, Telegram daemon, and `claude -p` scouts live today). No immediate port — the sidecar architecture works. But future ideas like `telegram-inline-keyboard-question-protocol` that benefit from in-session persistence now have a cleaner home than Agent SDK.
7. **Post-quantum research — no action** (Headline #5). Reference point for any future buyer security review that asks about post-quantum readiness. Current Strandworks answer: "no in-use crypto path affected; recommend crypto-agile architecture per Anthropic guidance." File away.
8. **Training-delay news — no action** (Headline #6). Removes "next Opus/Sonnet tier this quarter" from planning assumptions. The 5.5-series + 4.7[1m] stack is the stable floor through at least January 2027. **Carry forward**: watch for post-share-unlock (12/15) earnings or pricing signals that might shift the cadence.
9. **Carry-forward**: watch MCP spec revision cadence (18 weeks unchanged is now the longest-ever gap — likely an authorship-transition artifact at AAIF). No action; this is pure monitoring.
10. **Carry-forward**: watch Strandworks-connected MCP servers (Linear, Supabase, Notion, Gmail, Telegram, Chrome, Blender) for Skills-over-MCP adoption. No server has shipped a skill yet; `/` menu will show `<server>:<skill>` entries when they do. Decide at that point: accept the skill, or deny via project-level permission.

## Pricing / Cost Watch

- **Fast mode removed for Claude Opus 4.8 (11/30)** — Headline #2. Closes the carried-forward tracking item from scout 2026-11-04. Verify no call sites with Recommended Action #4. Migration to Opus 5.5 keeps `speed: "fast"` at the 5.5-tier price point.
- **Sonnet 4.5 retired (11/30)** — hard retirement, calls error immediately. Verify no call sites with Recommended Action #3. Sonnet 5.5 is the recommended successor at the current-generation price point.
- **Claude Opus 4.5 retirement remains on track for 2027-01-22** (51 days from report date). Recommended successor: Opus 5.5. Direct fit: pinned-to-4.5 call sites need migration — grep sweep from last scout's Recommended Action #2 remains the next sweep. Carried forward.
- **Auto-compact dropping to ~400K on 1M-context models (2.1.334, 12/01)** — Headline #1. **Direct cost impact**: sessions that previously ran to 700K-900K context before compacting will now compact at ~400K, materially reducing input-token billing per compaction-eligible turn. Positive for Strandworks' Opus 4.7[1m] scout-fleet default. No action required; monitor one week of actual cost to confirm the win.
- **New cache-write pricing keys (2.1.334, 12/01)** — `cacheWrite5m`, `cacheWrite1h`, `longPrompt` + gateway pricing overrides. Lets modelPricing configs report true session cost including cache-write charges. Direct fit if any Strandworks reporting underreports Opus 4.7[1m] cost by excluding cache-write on first-turn of a long context. Low action — cosmetic for dashboard accuracy.
- **No model price changes in-window beyond Sonnet 4.5 retirement and Opus 4.8 fast-mode removal.**
- **Managed Agents on Bedrock is pricing-neutral for Strandworks today** (Headline #4) — AWS bills, no Managed Agents service fee during preview, strategic-only until a customer runs on AWS.

## Nothing New (Watchlist)

- **MCP spec revision after 2026-07-28** — **still** none. **18 weeks** (vs 17 last scout). Longest gap since the protocol launched; flagged in every scout since 2026-09-02. The 11/24 Skills-over-MCP beta + Tasks/Elicitation GA remain client/server availability, not a new spec revision. Watch AAIF for visible spec-authorship activity.
- **Anthropic engineering blog post cadence** — **1 post in-window-adjacent** (11/25 Rust migration), **0 in-window** at `/engineering`. Last `/engineering` post was 11/13 "Building strong safety evaluations." The ~3-4 week cycle continues.
- **GA release of Message Threads** (shipped beta 11/02, carried forward) — still beta. Worth tracking because GA removes the `message-threads-2026-08-12` header requirement and locks in the 35% TTFT win as default on long-context workloads.
- **GA release of Code Mode** — shipped experimental 11/12. "May change or be removed in any release" per docs. Still experimental this week. Worth tracking for Agent SDK / `claude -p` support ([open FR](https://github.com/anthropics/claude-code/issues/109679)) and HIPAA / ZDR compatibility.
- **IP allowlisting beta → GA** (shipped beta 11/05, carried forward) — still beta.
- **Anthropic newsroom cadence post-IPO** — IPO closed 11/20; first post-close earnings call remains the next material pricing signal. Share unlock 12/15 is the next observable event.
- **Managed MCP catalog expansion** — official Anthropic catalog unchanged in-window.
- **MCP server-side adoption of Skills over MCP** — none of the Strandworks-connected servers (Linear, Supabase, Notion, Gmail, Telegram, Chrome, Blender) has confirmed Skills support as of this scout.
- **Next-generation Claude model tier** — training delayed 6+ weeks per Dario's 12/01 statement. Expect no 6.0 / 6.5-series tier before late Q1 2027.
- **Post-share-unlock trading (2026-12-15)** — ~303M shares, ~$26.9B notional. Flag for next week's scout; may precede pricing-governance signals.

## Parked Idea Unblocks

**No parked ideas unblocked this week.** All 27 `_ops/idea-vault/*.md` entries remain gated on market, hardware, regulatory, or money blockers that this week's shipped capabilities don't move. Scan against each in-window capability:

- **Auto-compact-400K (Headline #1)** — Cost / context-window ergonomics. No idea-vault entry is blocked on "we can't afford long-context scout runs."
- **Sonnet 4.5 retired + Opus 4.8 fast-mode removed (Headline #2)** — Model lifecycle. No idea-vault entry is blocked on availability of Sonnet 4.5 or Opus 4.8 fast mode.
- **Mod SDK expansion (Headline #3)** — In-session middleware primitives. Nearest-miss is `telegram-inline-keyboard-question-protocol` (the Mod SDK could in principle host the inline-keyboard flow in-session instead of via a sidecar daemon), but that idea's `blocked_on:` is "small spec — answer-callback path through daemon → outbox handoff back to inbox; ~2-4 hour build" — i.e., **time-gated**, not capability-gated. The Mod SDK doesn't change the ~2-4 hour build estimate; it's an architectural option alongside the daemon path, not a new unblock. Leave parked.
- **Managed Agents on Bedrock (Headline #4)** — Deployment architecture. The ideas gated on healthcare/academic/EMS procurement (`medcapture-hand-kinematics-robotics`, `sim-lab-rfid-ultrasound-trainer`, `sim-lab-mockup-print-bank`, `medsim-school-employer-custom-content`) have **market-signal gates** ("first paying pilot," "≥3 sim-center directors validate demand"), not deployment-architecture gates. Managed Agents on Bedrock becomes the deployment path for the day one of those customers appears asking for AWS-native inference, but customer-not-present remains the blocker.
- **Post-quantum attack announcement (Headline #5)** — Platform-research signal. No idea-vault entry is blocked on post-quantum crypto readiness.
- **Training delay (Headline #6)** — Model cadence. No idea-vault entry is blocked on next-tier model availability.
- **Mod SDK + Skills over MCP + "Migrating API to Rust" + Enterprise Analytics projects** — Tooling/plumbing. No idea-vault entry moves on these.

Sampled `blocked_on` fields that remain unmoved this window (consistent with the five preceding scouts):

- **`medcapture-hand-kinematics-robotics`** — "MedCapture v1 has first paying pilot AND ≥1 humanoid/medical robotics company signals concrete procurement intent for clinical hand-motion datasets at meaningful price points." No move.
- **`medsim-data-gathering-analytics`** — "≥10 scenarios live with ≥100 completions each." Capability-independent.
- **`instrumented-task-marketplace-for-ai-training`** — "AI primes pay per-task to third-party marketplace vs. building in-house." Nearest-miss (Managed Agents on Bedrock could in principle lower an AI-prime's buy-vs-build barrier) but the gate is AI-prime willingness-to-pay, not deployment plumbing.
- **`sim-lab-rfid-ultrasound-trainer`** + **`sim-lab-mockup-print-bank`** — "MedCapture lands first sim-lab pilot AND ≥3 sim-center directors validate demand." Market-gated.
- **`zoll-stryker-bracket`** — MedCapture pitch stability + medic validation. Market-gated.
- **`group-matchmaking-cascading-tinder`** — App Store policy triad. Regulatory.
- **`longplay-monument`** — Capital-gated.
- **MedSim-Game ideas** (`medsim-marketing-gtm`, `medsim-revenue-angles-expansion`, `medsim-school-employer-custom-content`) — live-product traction gates.
- **Hardware/money-gated** (`ai-multiview-video-generator`, `3rdrider-snap-spectacles`, `haptic-mirror-d4rt`, `regional-ems-ecosystem-simulator`, `ems-event-robot-fleet`, `display-cube-six-screens`, `swappable-shells-animated-screens`).
- **`telegram-inline-keyboard-question-protocol`** — Time-gated (~2-4 hour build). The Mod SDK is an architectural option but doesn't shorten the build.

If a future scout sees **(a)** an AI-prime (xAI/Tesla/Figure/1X/Physical Intelligence) publicly buying third-party task datasets, **(b)** a humanoid-robotics company publishing a clinical-hand-motion dataset procurement RFP, **(c)** an Apple/Google App Store policy change on hookup-adjacent apps, **(d)** Anthropic shipping on-device inference that moves `3rdrider-snap-spectacles` latency math, **(e)** a sim-lab or EMS-system customer explicitly asking for AWS-native inference (which Managed Agents on Bedrock would then satisfy), or **(f)** a Strandworks-used MCP server (Linear, Supabase, Notion, Gmail, Telegram, Chrome, Blender) shipping its own Skills-over-MCP package that collapses current workaround-prose into a single skill invocation, flag immediately — those would be real unblocks.
