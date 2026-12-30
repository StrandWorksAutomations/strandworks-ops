---
name: Claude-Capability Scout - 2026-12-30
description: 7-day window (12/24 → 12/30). **Holiday freeze week — one of the quietest on record since the scout started.** Zero Developer Platform entries, zero Anthropic news/alignment/research posts, zero SDK releases, zero new models, zero MCP spec revisions. **Only one Claude Code release** (2.1.358 — 12/24, a single Windows auto-mode fix for `rm` in Git Bash with un-written-out targets like `cd out && rm -rf *`; N/A Strandworks — no Windows runtime). **The one real surface that shipped meaningful work in-window: the Claude desktop app** (five builds over 12/24-29). **Headline #1 (agent-team lens, desktop app 12/24): Live Artifacts + auto-continue at usage limit shipped to desktop-app Code sessions**. Live Artifacts = web pages Claude saves on your computer that it can then find/change/make in Code sessions (toggle `liveArtifactsEnabled: false` to opt out). Auto-continue = a Code session that stopped at your usage limit **resumes by itself when the limit resets**, if that reset is within 24 hours (toggle `autoContinueAtUsageLimit: false` to opt out). Direct fit for Strandworks lane agents and long scout sweeps on Max — the "silent death at usage-limit" footgun is now a known default-on 24h-window resume. Pair with [[lane-agents-opus-capped]] and [[claude-ops-vps]]. **Headline #2 (desktop app 12/29): Windows draft/settings persistence fix + Office-paste handling + error recovery in tasks and browser + Code and third-party connector improvements**. The Windows draft-loss fix is N/A (no Windows runtime), but the task/browser error recovery is a direct uplift for Chrome MCP flows and the owner-loop browser surface. **Also in-window (desktop app 12/24)**: the separate Claude Design window was removed from the desktop app (standalone `claude.ai/design` was already shut 12/14 — this is the desktop-app cleanup that followed). **Three late-caught items from the prior scout window that moved the product-build and agent-team levers but were not headlined 12/23**: (a) **Claude 3D Builds (12/21, Pro/Max/Ultra beta)** — new artifact type that turns a description, photo, sketch, or CAD file into a **3D model you can edit, test in a physics simulation, and export as STL / 3MF / STEP**; imports STEP/STL/3MF/OBJ/DXF/SVG up to 400MB STEP; runs on web + desktop app + iOS + Android. **DIRECT HIT for MedSim-Game's physiology-prop pipeline** — POCUS probe prototyping, LP15 monitor chassis, clinic props, Blender-adjacent prop iteration with physics check and native printable export. Compounds with Opus 5.6's vision + spatial + 3D gains ([[medsim-pocus-ultrasound]], [[medsim-lifepak15-monitor]], [[medsim-town-buildings]], [[wounded-patient-mesh-pipeline]]). Capability layer softens execution cost on parked `sim-lab-mockup-print-bank` and `sim-lab-rfid-ultrasound-trainer` but neither is unblocked (both are MARKET-gated on MedCapture pilot + 3 sim-director demand-validation conversations, not tech). (b) **Project Messaging (Claude app, 12/22 beta, Pro/Max/Ultra)** — one project can message another, asking the first time, with per-project toggle in settings. **Direct Strandworks fit**: 23+ projects in `/PROJECTS/`; cross-project state negotiation without merging workspaces is now native on the app surface. Pair with [[owner-loop]] — distinct from `swd` (owner loop = human-in-the-loop decisions, Project Messaging = project-scoped context handoff). (c) **Claude Duet Controls (12/21 Plan)** — model + effort selector for Duet. Carry-over for anyone pinning Duet behavior; agent-team lens; N/A if Duet not used. **MCP spec remains 2026-07-28 (22 weeks unchanged, extending the longest-ever gap).** **No parked ideas unblocked this week** — 3D Builds reduces execution cost on sim-lab-print-bank, sim-lab-rfid-ultrasound, and display-cube-six-screens but satisfies no gating condition (all three are market- or time-gated, not capability-gated). **Opus 4.1 Bedrock retirement 2027-01-08** (9 days from report date, N/A Strandworks today). **Opus 4.5 retirement 2027-01-22** (23 days from report date, N/A Strandworks today — but any scheduled task referencing Opus 4.5 by name needs to move to 5.5 or 5.6 before cutoff). **Double usage limits on eligible paid plans continues through 2027-01-03** (4 days left on the window; burn remaining Max-plan burst capacity on MedSim passes, Blender bakes, or scout sweeps before cutover).
metadata:
  type: report
project: _ops
status: report
---

# Claude-Capability Scout - 2026-12-30

Window: 2026-12-24 → 2026-12-30 (7 days, following last scout's 12/17 → 12/23 window). **One of the quietest scout windows on record.** 1 Claude Code version in-window (2.1.358, 12/24, a single Windows-specific line). 0 Anthropic Developer Platform changelog entries. 0 Anthropic newsroom posts. 0 alignment reports. 0 SDK releases. 0 MCP spec revisions. 0 new models. The only surface that shipped meaningful user-visible work in-window: the **Claude desktop app** (5 builds across 12/24, 12/28, 12/29), which added **Live Artifacts** and **auto-continue at usage limit** to Code sessions, plus a Windows draft-persistence fix and error-recovery improvements to tasks/browser. Also catching up on 3 late-missed items from the 12/17 → 12/23 window: **Claude 3D Builds** (12/21 Pro/Max/Ultra beta), **Project Messaging** (12/22 Pro/Max/Ultra beta), **Claude Duet Controls** (12/21 Plan). **MCP spec revision remains 2026-07-28 (22 weeks unchanged, longest-ever gap).** Flagship remains **MedSim-Game** per `/PROJECTS/CLAUDE.md`.

## Releases This Week

### Claude Code

**1 version in-window** (2.1.358, 12/24). Full changelog at [code.claude.com/docs/en/changelog](https://code.claude.com/docs/en/changelog).

- **v2.1.358 (12/24)** — Windows: Improved auto mode to check an `rm` in Git Bash whose target isn't written out, such as `cd out && rm -rf *`, instead of asking or refusing. **N/A Strandworks today** — no Windows runtime in Mac + Shadow VM (Ubuntu) + DO droplet (Ubuntu) + Command Station (RunPod Linux) stack. File only.

No 2.1.359 / 2.1.360 in-window. No non-Windows additions or changes.

### Claude Desktop App (the real surface this week)

Five desktop-app builds across 12/24, 12/28, 12/29. Two carry material capability changes — the rest are patch rollups. Full app changelog at [claude.com/docs/cowork/changelog](https://claude.com/docs/cowork/changelog) (returns 404 live, but [belltowerdigital](https://www.belltowerdigital.com/resources/claude-release-tracker/) mirrors it).

- **v20.3155.1 (12/24)** — **HEADLINE #1.** Added **Live Artifacts** to Code sessions: web pages Claude saves on the user's computer that it can then find, change, and make. Settings key: `liveArtifactsEnabled: false` disables. **Note**: a page no longer asks before it first uses Claude, and its requests count toward org usage (the app still limits how many it sends). Direct fit for Strandworks lane agents that produce iterative HTML/dashboard artifacts — scout reports, cockpit prototypes, briefing pages. Compounds with [[strandworks-cockpit-live]] + [[owner-loop]] workflows.
- **v20.3155.1 (12/24)** — **HEADLINE #1 (b).** Added **auto-continue at usage limit** to Code sessions: a session stopped by a usage limit **continues by itself when the limit resets, if that is within 24 hours**. Settings key: `autoContinueAtUsageLimit: false` disables. Managed-settings admin can enforce. **Direct fit on claude.ai Max** — the "silent death at usage-limit mid-run" footgun ([[lane-agents-opus-capped]] experienced this on long Blender bake supervision) is now default-on 24h-window resume. Pair with last scout's Resumable Messages beta (API-side) — now both the conversation (Resumable Messages) and the Code-session shell (auto-continue) can survive their respective limits.
- **v20.3155.1 (12/24)** — **Removed separate Claude Design window** from the desktop app. Links to Claude Design now open the Design page in Claude's main window, or in the browser. Follow-on to the **December 14** shutdown of standalone `claude.ai/design` (Claude Design is now fully embedded into Claude; all design starts happen in a conversation, Claude Code, or the Artifacts page). **Direct fit for Strandworks**: if any Strandworks workflow pointed to the separate Design window, those URLs now route to the main window.
- **v20.3155.1 (12/24)** — Fixed a crash on some Ubuntu 26.04 computers when a confirmation or notice opened. **Direct fit for Shadow VM (Ubuntu 26.04) + DO droplet** — the desktop app is rare on these surfaces but non-zero.
- **v20.3155.1 (12/24)** — Multiple browser, session, and SSH-related fixes; "extensive third-party improvements including live artifacts and auto-continue features". Patch-roll content.
- **v20.3155.2 (12/28)** — Bundled Claude Code 2.1.358. Rollup only.
- **v19.39161.8 (12/28)** — Minor patch. Rollup only.
- **v20.10192.0 (12/29)** — **HEADLINE #2.** Fixed **unsent drafts and some settings being lost at every launch on some Windows PCs** (N/A Strandworks — no Windows). Improvements to **pasting from Office applications** (N/A Strandworks — no Office stack). **Enhanced error recovery in tasks and browser functionality** (**DIRECT FIT** — Chrome MCP + Claude's Browser Beta sessions are known to drop mid-automation; improved browser error-recovery reduces re-run cost). **Multiple Code and third-party connector improvements** (direct fit for any connected MCP / connector — Blender, Chrome, Supabase, Gmail).
- **v20.10192.1 (12/29)** — Bundled Claude Code 2.1.358. Rollup only.

### Anthropic Platform (Developer Platform)

**0 in-window entries.** Full changelog at [platform.claude.com/docs/en/release-notes/api](https://platform.claude.com/docs/en/release-notes/api). Last in-window entry was 12/22 (Resumable Messages beta + Claude Enterprise cost/usage report schema loosening + Claude Tag API credentials/domains), covered in last scout's Headline #3.

### Anthropic Research + News

**0 in-window posts** at [anthropic.com/news](https://www.anthropic.com/news) or [alignment.anthropic.com](https://alignment.anthropic.com). Last in-window posts were 12/21 (Opus/Sonnet 5.6 release, Constitution v2, Aligning Claude, Speed-Limit Pilot) and 12/17 (Claude Conjectures), all headlined in last scout.

### MCP Ecosystem

- **MCP spec revision date**: still **2026-07-28**. **22 weeks unchanged** (extending the longest-ever gap). No in-window release. Experimental file-uploads-and-downloads extension continues as of 2026-11-10 — still a rough extension definition, not a spec revision.
- **No new entries** in Anthropic's official MCP catalog this week — no in-window additions or removals surfaced.
- **MCP connector beta headers in play** (unchanged from last scout):
  - `mcp-client-2026-11-21` — enables images from MCP tools.
  - `resumption-2026-10-08` — resumable messages.
  - `thinking-display-titles-2026-12-01` — thinking titles.
- **Skills from MCP servers remain GA** (2.1.353, 12/18, last scout). No further movement.

### Agent Patterns + Best Practices

**0 in-window official Anthropic guidance.** No new blog posts, no new skills documentation, no constitution updates. Constitution v2 (12/21, last scout) and the two alignment technical reports (12/21, last scout) remain the most recent official reference reading.

### Adjacent Tooling

No notable shifts this week. Cursor, Aider, Codeium, Continue, open-source agent frameworks — routine releases only; no competitive-positioning shift vs Claude Code.

## Late-Caught From Prior Window (12/17 → 12/23)

Three items the 12/23 scout did not surface. All three are live now and directly actionable.

- **12/21 — [Claude 3D Builds (Pro/Max/Ultra beta)](https://www.anthropic.com/news/claude-3d-builds)** — **DIRECT MEDSIM FIT (product-build lens).** New artifact type that turns a **description, photo, sketch, or CAD file into a 3D model** you can **edit, test in a physics simulation, and export as STL / 3MF / STEP**. Imports STEP/STL/3MF/OBJ/DXF/SVG; STEP files accepted up to 400 MB. Runs on web, Claude desktop app, iOS app, Android app. Excludes Team and Enterprise accounts. Explicit statement in the launch notes: "arrives alongside Claude Opus 5.6 and Sonnet 5.6, two new AI models that Anthropic says are substantially better at visual reasoning and spatial awareness than their predecessors" — paired launch. **Direct Strandworks fits**:
  - **MedSim-Game physiology-prop pipeline** — POCUS probe body prototyping ([[medsim-pocus-ultrasound]]), LP15 monitor chassis variants ([[medsim-lifepak15-monitor]]), clinic prop iteration ([[medsim-clinic-walkable-scene]]).
  - **Blender-adjacent prop iteration with physics check** — sketch → edit → physics-sim → STL/STEP out → Blender for scene-dress → R2 asset library. This is a credible shortcut layer above the wounded-patient mesh pipeline ([[wounded-patient-mesh-pipeline]]).
  - **Parked-idea note**: this does **not** unblock `sim-lab-mockup-print-bank` or `sim-lab-rfid-ultrasound-trainer` — both are MARKET-gated (MedCapture pilot + 3 sim-director demand-validation conversations), not capability-gated. When the market gate unblocks, 3D Builds materially reduces per-device prototyping cost.
  - **MedCapture-parked note**: the same reduction applies to `medcapture-humanoid-robot-extension` and `medcapture-hand-kinematics-robotics` prototyping — again capability layer, not gate-satisfying.
- **12/22 — [Project Messaging (Claude app beta)](https://claude.com/docs/cowork/changelog)** — **DIRECT STRANDWORKS FIT (agent-team lens).** One project can message another; Claude asks the first time (Allow once / Always allow); per-project toggle in Project settings > General ("Let this project and other projects message each other"). Pro/Max/Ultra plans. Runs at claude.ai/code, in the Code tab of the Claude desktop app, and in the Claude mobile app. **Direct fit**: the Strandworks portfolio holds 23+ projects in `/PROJECTS/`; cross-project context handoff was previously manual (copy-paste or `swd` channels for owner-visible decisions). Project Messaging is now native for project-to-project context handoff that does not require owner adjudication. **Distinction from the owner loop**: [[owner-loop]] / `swd` handles decisions Jonathan must rule on; Project Messaging handles "ask another project for a fact." They are not interchangeable — never route a decision-class question through Project Messaging.
- **12/21 — Claude Duet Controls (Plan subscribers)** — Added model + effort controls for Duet. Carry-over for Duet workflows; agent-team lens; N/A Strandworks if Duet is not in active use. File only.

## Recommended Actions

- **Enable or audit auto-continue at usage limit on desktop-app Code sessions** — if the Mac desktop app is on Code sessions and the default is already on (it is), note it in the ops playbook. Component: [[lane-agents-opus-capped]], DO droplet (headless, N/A), Shadow VM (also N/A). Verify: `grep autoContinueAtUsageLimit ~/.claude/managed-settings.json ~/.claude/settings*.json` — add `autoContinueAtUsageLimit: false` only if a specific lane agent should *not* auto-resume.
- **Audit Live Artifacts default behavior** — some Strandworks lane agents may produce HTML that Claude now holds as a Live Artifact and can mutate. Verify no unintended artifact persistence on the Mac. Component: `~/.claude/` + any project's Code sessions. Verify: `grep liveArtifactsEnabled ~/.claude/**` — if nothing set, default is on; decide per-project.
- **Prototype Claude 3D Builds on one MedSim prop** — recommended first pass: **POCUS probe body**. Workflow: (1) sketch or describe probe → 3D Builds generates model → physics-sim check → export STEP → open in Blender → dress/texture → R2 upload. Cost: Max plan + ~1h. If the roundtrip is good, extend to LP15 monitor chassis. If not, write what broke and park. Component: `/PROJECTS/MedSim-Game/`, [[medsim-pocus-ultrasound]], [[medsim-lifepak15-monitor]].
- **Enable Project Messaging on one cross-project pair as a test** — recommended first pair: `MedSim-Game` ↔ `Knowledge_Vault`. The physiology engine periodically needs facts from curated Vault docs; messaging lets the MedSim-Game project ask the Knowledge_Vault project directly, without owner middleman. Test prompt: "Ask Knowledge_Vault for the current GAS-contraction coupling signed spec." If round-trip is clean, extend to MedSim-Game ↔ ADVERTISING (asset-library questions) and MedSim-Game ↔ `strandworks-ops` (Linear/decision-context questions). Component: Claude desktop app settings per project.
- **Audit Chrome MCP + Claude's Browser Beta error-recovery regressions** — 12/29 desktop app shipped "enhanced error recovery in tasks and browser functionality". Next time Chrome MCP flow completes a non-trivial automation, note whether re-run cost dropped (fewer silent drops mid-session). No proactive change needed. Component: [[mcp-dedicated-chrome-beta]].
- **Opus 4.1 Bedrock retirement note** — 2027-01-08 (9 days from report date). N/A Strandworks today (no Bedrock surface).
- **Opus 4.5 retirement note** — 2027-01-22 (23 days). N/A Strandworks today (no Opus 4.5 flows identified in `/PROJECTS/_ops/`); if any scheduled task or skill still references `claude-opus-4-5` by name, move to Opus 5.5 or 5.6 before cutoff. **Audit**: `grep -r "claude-opus-4-5" /Users/jonathanbouren/PROJECTS/_ops /Users/jonathanbouren/.claude/` before 2027-01-22.
- **Double-limit window closes 2027-01-03** — 4 days left on the holiday-promo double usage limit on eligible Max plans. Direct fit: burn remaining double-cap on any high-value MedSim pass, Blender bake, 3D Builds trial, or scout sweep in the window. Verify: `/status` for the double-limit indicator.

## Pricing / Cost Watch

- **No in-window pricing changes.** Opus 5.6 / Sonnet 5.6 pricing unchanged from last scout (Opus $4/$20 per Mtok, Sonnet $2/$10 per Mtok, 1M context, 30-day retention default). "Expect pricing stability through Q1 2027" planning assumption continues to hold.
- **Double-usage-limit window on eligible paid plans continues through 2027-01-03**. **Direct fit for Strandworks Max** — 4 days of burst capacity remaining. Pair with recommended-actions "burn on high-value passes" above. Bouren Plan § monthly AI tooling line: no change this week.
- **Live Artifacts cost note** — first-time pages no longer ask before using Claude; requests count toward organization usage. Direct fit: if any Strandworks lane agent produces many HTML artifacts and each may self-invoke Claude, token cost could creep. **Verify**: watch `/status` token-burn rate on the next lane-agent HTML-heavy pass; set `liveArtifactsEnabled: false` on any agent whose output would call Claude repeatedly.
- **Auto-continue cost note** — a session that resumes auto on the 24h window continues to burn tokens on your Max plan; the user-visible behavior is "the session finished eventually", but the cost is spread across two or more billing windows. Direct fit if any lane agent on auto-continue uses up a disproportionate share of the limit on resume. **Verify**: check the end-of-month Max-plan breakdown for the first full month after auto-continue has been live.

## Nothing New (Watchlist)

- **MCP events in Claude Code (opt-in beta)** — still `CLAUDE_CODE_EXPERIMENTAL_MCP_EVENTS=1` on 2.1.345+. No connected Strandworks MCP server offers events yet. Strategic.
- **Auto model router (Enterprise beta)** — rolled out 12/14 two scouts ago; no expansion to non-Enterprise plans. Strandworks on claude.ai Max cannot access.
- **Native-platform fast mode for Opus 5.6** — "coming soon" per 12/21 release post; still not live.
- **Opus 5.6 / Sonnet 5.6 on `bedrock-mantle`** — not yet available.
- **MCP spec revision** — still 2026-07-28, **22 weeks unchanged, longest-ever gap**.
- **Claude Code on the web — `/memory` command** — shipped in 2.1.348; audit how Strandworks uses it the next time a cloud session matters.
- **Resumable Messages (API beta)** — shipped 12/22 last scout (Headline #3); no Strandworks adoption yet. Prototype target remains the physiology-engine long-job integration. Component: [[medsim-physio-standalone-repo]].
- **Images from MCP tools (beta)** — shipped 12/18 two scouts ago. No Strandworks-connected MCP has adopted the feature yet (Blender MCP is the natural first). Component: `/PROJECTS/MedSim-Game/` Blender MCP integration.
- **Thinking titles (beta)** — shipped 12/21 last scout. Status-line dashboard integration still pending.
- **Cryptanalysis cyber-safeguard auto-switch** — unchanged: Opus 5.5 → Opus 5 (not 5.6) when flagged.
- **Rust SDK public beta** (12/16) — `/claude-api` skill picked up Rust SDK guidance in 2.1.353. No Strandworks Rust path today.

## Parked Idea Unblocks

No parked ideas unblocked this week. **One capability-layer softening** worth logging (not an unblock):

- **3D Builds compounds on 5 parked ideas** — `sim-lab-mockup-print-bank`, `sim-lab-rfid-ultrasound-trainer`, `medcapture-humanoid-robot-extension`, `medcapture-hand-kinematics-robotics`, `display-cube-six-screens`. In all 5 cases, the gating condition is NOT capability. `sim-lab-*` and `medcapture-*` are MARKET-gated (MedCapture pilot + 3 sim-director demand-validation; or MedCapture first-pilot-landed). `display-cube-six-screens` is TIME-gated (barad-dûr v2 prerequisite + recreational-slot occupied). **Recommended action for all 5: WAIT**. File the capability note; keep parked. Revisit when the specific gate (market / barad-dûr v2) moves.

All other parked ideas (`ai-multiview-video-generator` — same tech/parent-project gate as last scout, Opus 5.6 vision + 3D Builds further soften but do not satisfy; `3rdrider-snap-spectacles` — consumer AR glasses <$800 still not shipping; `haptic-mirror-d4rt` — market; `instrumented-task-marketplace-for-ai-training` — customer validation; `longplay-monument` — money + opsec; `group-matchmaking-cascading-tinder` — regulatory triad; `zoll-stryker-bracket` — field validation + flagship; `swappable-shells-animated-screens` — barad-dûr v2 gate; `medical-mmo-open-world` — substrate maturity; `medsim-marketing-gtm` / `medsim-data-gathering-analytics` / `medsim-revenue-angles-expansion` / `medsim-school-employer-custom-content` — product-maturity gates; `regional-ems-ecosystem-simulator` — engineering bandwidth; `runway-dev-portal-exploration` — money + worthiness; `ai-augmented-field-sales-scaling` — liaison hire gate; `telegram-inline-keyboard-question-protocol` — owner-loop supersedes; `medcapture-stereo-second-camera` — hardware + market; `military-parallel-pipeline` — flagship gate; `painting-wars-pixel-rts` — flagship gate; `ems-event-robot-fleet` — hardware + regulatory + flagship gate) remain blocked by non-capability constraints that this week's Claude ecosystem changes do not satisfy.
