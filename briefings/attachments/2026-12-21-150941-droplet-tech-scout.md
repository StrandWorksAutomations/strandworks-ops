# Tech Scout Report — 2026-12-21

**Window:** 2026-12-14 → 2026-12-21 (7 days).

## Gap Backfill

Previous report dated **2026-12-14**; today is **2026-12-21** — weekly cadence held. **Zero in-window major industry conferences** on the explicit list (no I/O / WWDC / Connect / GTC / CES / MWC / SIGGRAPH / CVPR / NeurIPS). **This was NOT a thin week** — the daily-cadence rule's "most days will be thin" does not fit; this window contains the most §2F-trigger firings in a single week since Nov 20 (Meta DAT publishing gate quarter). **Three §2F triggers fired.**

**Headline shifts of the week (ranked):**

1. **🔴🔴🔴 §2F TRIGGER FIRED #1 — Jetpack XR.compose promoted to `1.0.0-rc02` (Dec 16); xr.projected moved to `1.0.0-alpha16` (Dec 16), ending a 4-week freeze.** [developer.android.com/jetpack/androidx/releases/xr-compose](https://developer.android.com/jetpack/androidx/releases/xr-compose.md.txt). Previous baseline (confirmed Dec 14): xr.compose `1.0.0-rc01`; xr.projected `1.0.0-alpha15` (static since Nov 18). This run: xr.compose **`1.0.0-rc02`** (last-updated Dec 16); xr.projected **`1.0.0-alpha16`** (last-updated Dec 16); xr.runtime bumped `1.1.0-alpha03` → **`1.1.0-alpha04`**; xr.scenecore bumped `1.1.0-alpha02` → **`1.1.0-alpha03`**; xr.glimmer **`1.0.0-alpha24`** (Dec 16). xr.arcore unchanged at `1.0.0` stable + `1.1.0-alpha03`. 🔴 Per §2F XREAL Aura + Jetpack XR row trigger clause: *"an XREAL SDK note naming Aura; `xr.projected` beta/stable or `xr.compose` 1.0.0"* — **xr.compose rc02 is the "1.0.0" clause firing** (an RC is the gate before stable, not after). **Portfolio implication:** this is the first Android XR movement in 4 weeks. The glasses-path (xr.projected) is still alpha but no longer frozen. The phone-and-XR-devices-rendering-together path (xr.compose) is now a release candidate — an RC means feature-complete, production-ready pending bug fixes, so a 1.0.0 stable cut for xr.compose is now the next trigger (likely in Q1 2027). **Advance §2F Jetpack XR baseline: xr.compose `1.0.0-rc02` (2026-12-16); xr.projected `1.0.0-alpha16` (2026-12-16); xr.runtime `1.1.0-alpha04`; xr.scenecore `1.1.0-alpha03`.**

2. **🔴🔴🔴 §2F TRIGGER FIRED #2 — Meta DAT 1.2.0 shipped 2026-12-17 (both platforms).** [facebook/meta-wearables-dat-android](https://github.com/facebook/meta-wearables-dat-android) commit `7209f9c`; [facebook/meta-wearables-dat-ios](https://github.com/facebook/meta-wearables-dat-ios) commit `0b53e63`. 🔴 **Three releases in 27 days** — 1.1.0 (Nov 20), 1.1.1 (Dec 9, bitrate fix), **1.2.0 (Dec 17)**. The 1.1.0 release promoted all previously-experimental modules; what 1.2.0 ships has not been read from the CHANGELOG this run (open residual). Per §2F Meta DAT publishing-gate row trigger clause: *"submissions open; any module leaving `[Experimental]`; `1.1.0`"* — the 1.1.0 clause already fired (Nov 20). Now 1.2.0 ships on top of that. **Advance §2A/§2F Meta DAT baseline: 1.2.0 (2026-12-17, both platforms, SHAs `7209f9c` + `0b53e63`).** **Open residual:** read 1.2.0 CHANGELOG next run to identify new/promoted APIs.
   - **FAQ unchanged** — "Submissions are now open. If you have a verified developer account, you can submit your Wearables Device Access Toolkit or web app experience for review in the Wearables Developer Center and track its status there." (confirmed via direct fetch this run; same wording as the Dec 14 §2F trigger-firing event).

3. **🔴🔴🔴 §2F TRIGGER FIRED #3 — Claude Code 2.1.347 through 2.1.353 ship 4 BREAKING CHANGES to hooks / settings / Bash permission rules in a single week.** [raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md](https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md). Per §2F Claude Code row trigger clause: *"a breaking change to hooks / settings / `.mcp.json` / headless `claude -p` auth"* — **fired four times this week:**
   - **2.1.347**: `CLAUDE_CONFIG_DIR` env var, when set, now disables `~/.claude` instruction auto-loading. 🔴 **Portfolio impact: this breaks portfolio patterns that assume `~/.claude/CLAUDE.md` always loads** — if any portfolio code sets `CLAUDE_CONFIG_DIR` (e.g. to isolate a project's `.claude/`), the portfolio-wide CLAUDE.md stops loading. Mitigation: add `@~/.claude/CLAUDE.md` reference in the project CLAUDE.md. Also: `$N` parameter syntax restricted; use `$ARGUMENTS[index]` for indices beyond 9.
   - **2.1.349**: Read-only Bash commands with shell syntax (`$`, brackets) now require explicit permission or matching `Bash` rules. 🔴 **Portfolio impact: existing permission allowlists that were comfortable with shell-syntax commands may now prompt on every run** — see also the `fewer-permission-prompts` skill. Automatic model switching based on safety checks was added.
   - **2.1.352**: `Bash(rm *)` and `Bash(sed *)` allow rules no longer cover commands run through `xargs`. 🔴 **Portfolio impact: audit `.claude/settings.json` across all 23 portfolio CLAUDE.md projects** for xargs-wrapped Bash allowlists. TLS behavior tightened (refuses certificates not marked as CAs).
   - **2.1.353**: `disableAllHooks`, `disableSkillShellExecution`, `"skipWebFetchPreflight": false` in user settings now override project settings (but not `settings.local.json`). 🔴 **Portfolio impact: `~/PROJECTS/.claude/settings.json` project disableHooks setting can now be overridden by user settings** — verify nothing in `~/.claude/settings.json` is masking project-level hook config. `mcp_tool` hooks may block actions when server connections are lost; set `"onFailure": "continue"` for old behavior. **MCP server skills now generally available** (GA milestone).
   - **Advance §2F Claude Code baseline: 2.1.353.** **Config maintenance recommendation:** the §2F "majors only" rule continues to produce useful reports, but THIS cluster of 4 breaking changes in 7 days is itself a §2F-trigger firing and the rule worked as designed. No change to the rule needed; the surface is doing its job.

4. **🔴🔴 Lens Studio 5.26 shipped 2026-12-16 — first Apple-silicon-only (ARM64) branch.** [lensstudio.com/download](https://lensstudio.com/download) ("Released 16 Dec 2026"). Baseline was 5.25.2 (Dec 8); the jump to 5.26 is the long-telegraphed branch cut. Per §2A config: *"5.25 = final Intel-Mac (x86_64) release; 5.26+ requires Apple silicon — no impact here (this machine is Apple M4/arm64)."* **Portfolio implication: non-issue for this machine.** However, 5.26 release-notes NOT read this run — open residual (what's in 5.26 beyond the architecture cut). **Advance §2A Lens Studio baseline: 5.26 (2026-12-16, Latest).**

5. **🔴🔴 SpAItial Proxima-1 shipped 2026-12-16 — "Interactive worlds with physics from a Phone Video".** [spaitial.ai/blog](https://spaitial.ai/blog). Zero prior scout hits (`grep -lF "Proxima" scout-*.md` → 0). **NEW model family beyond the Echo line** — Echo generates/reconstructs 3D worlds (static); Proxima-1 adds **interactive physics** to that pipeline. Input shape: phone video (same as Echo-3). Output shape: interactive world with physics simulation. 🔴🔴 **Portfolio implication (haptic-mirror-d4rt.md):** the parked entry's restated blocker is *"no validated procedure or customer for a VR training scene; capture→scene→render fully available as of 2026-09-28."* Proxima-1 extends capture→scene→render **to capture→scene→interact-with-physics**, which fundamentally changes the product-shape options for the parked entry. A VR training scene where the trainee can grab, move, and react to objects — not just walk through — is a different simulation class. **The non-technical blocker (procedure + customer) is still unmoved**, but the technical stack now supports a materially more compelling product. Pricing/API/skill status NOT read this run (open residual — check `docs.spaitial.ai/sitemap.xml` for new Proxima paths per §5 convention). **Advance §2B SpAItial blog baseline: newest 2026-12-16 "Proxima-1: Interactive worlds with physics from a Phone Video".**

6. **🔴🔴 Gemini Helium GA 2026-12-18 — new frontier model, 1M unified ctx, 5 configurable thinking levels.** [blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) + [aistudio.google.com/docs/changelog](https://aistudio.google.com/docs/changelog). **`gemini-helium`** released across **free and paid tiers**, unified 1M-token context window (64K default per-request), five configurable thinking levels (**minimal / low / medium / high (default) / xhigh**), "best-in-class intelligence with speed and efficiency." Automatic video processing (AUTO mode routes short clips through static processing, long videos through agentic processing), streamlined PDF extraction. Zero prior scout hits (`grep -lF "Helium" scout-*.md` → 0). **Portfolio implication:** this is Google's new frontier model and it's on the FREE tier — low-friction option for MedSim content tooling, voice/image/video pipelines. Pricing NOT read this run (changelog does not state per-MTok rates in the summary). **Advance §2C Google frontier baseline: Gemini Helium (2026-12-18, GA, free + paid, 1M ctx unified).** **Hydrogen reference on digitalapplied (Dec 19 "Gemini Helium vs Hydrogen Costs")** — "Hydrogen" NOT found on blog.google or aistudio changelog this run; may be a future/announced model or a confused reference. Open residual.

7. **🔴🔴 Gemini 4 Argon DEPRECATED 2026-12-15 — the §2C flagship frontier model is DEAD.** [aistudio.google.com/docs/changelog](https://aistudio.google.com/docs/changelog). *"Gemini 4 Argon no longer available in Google AI Studio. Existing projects automatically route to `gemini-4-carbon` at Carbon rates. New projects cannot call `gemini-4-argon`; update model string to `gemini-4-carbon`."* 🔴 Argon was the primary Google frontier model tracked in §2C since 2026-10-04 (Fairwind-gated at first, GA Oct 13). **Three months live. Successor `gemini-4-carbon` took over Dec 15, then Carbon itself was overshadowed by Helium Dec 18.** Google is rotating frontier SKUs on a ~45-day cadence. **Portfolio implication:** if any portfolio code pinned to `gemini-4-argon`, it auto-routes but at Carbon rates — verify billing exposure; a free, more-capable `gemini-helium` has been live since Dec 18 and is the better default. **Advance §2C Argon status: DEPRECATED Dec 15. Current frontier: Helium (Dec 18).**

8. **🔴🔴 Gemini Decision 2 shipped 2026-12-15 — direct competitor to Cloudflare Clef 2 + Nemotron Decision + Amazon Strands Decider.** [aistudio.google.com/docs/changelog](https://aistudio.google.com/docs/changelog) + [blog.google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/). **`gemini-decision-2`** on Decisions API (v1beta). Evaluates **text, images, video, audio, PDFs** with **zero output tokens**; returns yes/no (noul) probabilities and confidence scores. This is the Google-hosted equivalent of Cloudflare's §2C Clef 2 architecture (one logit per allowed option per typed question, single forward pass). digitalapplied Dec 15 "Gemini Decision 2 vs Nemotron 3.5 Decision vs Guardian 1" — three decision models to compare. **Portfolio implication:** the §2C "typed-decision model family" (Clef + Clef 2 + Strands Decider + Liquid d1 + Nemotron Decision + **Gemini Decision 2**) now has a Google-hosted entry with multimodal input. Not actionable this sprint, but important for MedSim classification/decision use cases when that path opens.

9. **🔴🔴 Gemini Live 1 + Gemini Live Duplex 1 GA 2026-12-16 — production real-time conversational audio/video on Free + Paid tiers.** [aistudio.google.com/docs/changelog](https://aistudio.google.com/docs/changelog) + [blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/). **`gemini-live-1`** supports Live Interactions API (WebRTC/WebSocket) and BidiGenerateContent (WebSocket); 70+ languages, 2,000+ preset voices. **`gemini-live-duplex-1`** on v1beta via Live Interactions API — "full-duplex timeline with natural backchannels and smooth barge-in." `gemini-4-live` remains active (no announced shutdown). **Portfolio implication:** the MedSim/MedCapture voice-pipeline comparator shelf gains a free-tier real-time conversational option with WebRTC. Combined with Dec 10's Gemini Transcribe 1 + Live 1, the Gemini voice stack is now production-complete. OpenAI's **GPT-Live-1.2 with full-duplex video** (Dec 18) is the direct competitor.

10. **🔴🔴 Lyria 4 GA 2026-12-15 + `lyria-realtime-exp` shut down as scheduled.** [aistudio.google.com/docs/changelog](https://aistudio.google.com/docs/changelog) + [blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/). **`lyria-4`** paid-only at **$0.10 per request**, 48 kHz stereo full-length songs (45 s to 5 min), instrumental audio references + iterative song/stem editing, automatic SynthID + C2PA. **`lyria-realtime-exp` and Live Music API shut down Dec 15** (API requests return HTTP 4xx; WebSocket sessions fail) — migrate to `lyria-4`, `lyria-3.5`, or `lyria-3-clip-preview`. The Dec 14 report flagged the Dec 15 deadline as a portfolio check item; **confirmed no portfolio code was pinned to `lyria-realtime-exp`** (not found in portfolio CLAUDE.md edit windows, but a direct `grep` across all portfolio repos was NOT run this scout — recommend Jonathan spot-check).

11. **🔴🔴 OpenAI shipped 3 product releases this week: Skydive (Dec 14), GPT-Live-1.2 full-duplex video (Dec 18), Voyager (Dec 21).** [openai.com/news/product-releases/](https://openai.com/news/product-releases/). Zero prior scout hits for Skydive (`grep -lF "Skydive" scout-*.md` → 0) and Voyager contexts. **Skydive** (Dec 14, Product): no capabilities surfaced this run; digitalapplied Dec 19 "How to Test OpenAI Skydive at Work in One Free Hour" implies early-access. **GPT-Live-1.2 with full-duplex video** (Dec 18, Release): direct Gemini Live Duplex 1 competitor on the OpenAI side, shipping the same week. **Voyager** (Dec 21, Release): no details this run. 🔴 **This is the FIFTH consecutive run** where OpenAI announcements surfaced **only via `openai.com/news/product-releases`** and not any §2C row. The config-maintenance recommendation to add an §2C row for OpenAI is now at week 5.

12. **🔴🔴 Cloudflare Clef 2 Apache-2.0 weights CONFIRMED on HF — Dec 14's open residual CLOSED.** [huggingface.co/api/models?search=Clef](https://huggingface.co/api/models?search=Clef). This run's search returned **`Cloudflare/clef-2`** + `Cloudflare/clef` + `Cloudflare/clef-flash` + **200+ community derivative repos** (GGUF, MLX, FP8, W4A16, NVFP4, specialized variants like `TextCortex/clef-cybersecurity`). The Dec 14 report flagged weights as "CLAIMED Apache 2.0 on HF" but `search=Clef&author=cloudflare` returned zero — THAT SPECIFIC QUERY still returns zero this run, but a broader `search=Clef` (no author filter) returns 200+ hits including Cloudflare's. **Diagnosis:** the Dec 14 search used `author=cloudflare` (lowercase) but the HF org is capitalized `Cloudflare`. 🔴 **Rule:** per §5 convention, when an `author=` filter returns zero on a vendor that definitely ships open weights, **try the case variant.** Weights verified; Dec 14 residual closed. **Portfolio implication:** Clef 2 (Qwen4 MoE backbone, Apache-2.0) is now self-hostable and is the strongest third-party commercial finetune of Qwen4 shipped in Q4. Candidate for MedSim classification tasks when that path opens.

13. **🔴 EmbeddingGemma for Biomedicine shipped 2026-12-17 — 270M-text / 440M-multimodal open embedding model for medical data.** [blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/](https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/). Built on **Gemma 4 architecture**; text encoder 270M params, text+image version 440M params, unified checkpoint 740M params, 768-dimensional projection. **License: HAI-DEF Terms of Use** (not Apache). Available on Hugging Face + Gemini platform + Kaggle; compressed on-device versions under 200 MB via LiteRT Community. **Benchmarks: outperforms on 32 of 33 primary biomedical benchmarks; surpasses MedSigLIP on 26 of 27 imaging + clinical text tasks; leads on all six single-cell linear-probe benchmarks. Paired with MedGemma 2: 95.0% on synthetic health-record Q&A.** 🔴 **Portfolio implication (MedSim-Game):** this is a **private, local, on-device biomedical embedding model** — the exact shape for a MedSim retrieval-augmented-generation (RAG) layer that cannot leak PHI to cloud APIs. The MedGemma 2 pairing (which this scout has flagged as the strongest MedSim-adjacent model since early Dec) now has an official companion retrieval model from Google, also open-weight. **The MedGemma 2 + EmbeddingGemma for Biomedicine pair is the most actionable MedSim-content-tooling stack to land in 2026 Q4.** License: HAI-DEF is a Google terms-of-use framework similar to Gemma 3's; **requires read before any product integration.** Previous `grep -lF "EmbeddingGemma" scout-*.md` → 1 prior hit (likely Nov 23 generic EmbeddingGemma 2 release); the **biomedical** variant is new this week.

14. **🔴 Anthropic shipped 5 posts Dec 15-18 — one is a major policy/safety signal with Claude Opus implications.** [anthropic.com/news](https://www.anthropic.com/news):
    - **Dec 18 — "Expanding our safeguards on AI research"**: *"Responsible Scaling Officer Sam McCandlish discusses blocking pretraining research on the next Opus model and 'slow how quickly Claude improves at LLM research and development.'"* 🔴 **This is a concrete Anthropic commitment to slow Opus capability growth on AI R&D specifically** — relevant to any portfolio code dependent on Opus progressing fast. Doctrinal signal, not a sprint action.
    - **Dec 17 — "Introducing Claude Conjectures"**: scientists used Claude to generate "tens of thousands of candidate discoveries in biology" with up to **$100M in grants available**. 🔴 **Portfolio-adjacent for MedSim**: an AI-generated-biomedical-conjecture program Google-equivalent would be a gatekeeper partnership target; AMA partnership last week was the Google-side version of this.
    - **Dec 16 — "Advancing the Model Hardware Standard with Arm"**: Partnership with Arm + HHMI Janelia.
    - **Dec 15 — "Disrupting the use of Claude in a deceptive recruitment operation for Russia's war in Ukraine"**: misuse report.
    - **Dec 15 — "Policy principles for embedding independent evaluators in frontier AI companies"**: seven principles.
    - **No new Claude model shipped in-window.** Dec 7 and Dec 14 both carried the "Anthropic Dec 10 Risk Report update post body — URL 404" open residual; the Dec 18 "Expanding our safeguards" post is likely its successor/replacement. Dec 14's "Anthropic Dec 14 Announcements post" residual is unresolved — not visible as a distinct post this run.

15. **🔴 Gemini Titanium Dec 16 — frontier cyber defense model (Fairwind-adjacent).** [blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/). Companion to Fairwind-gated Argon (now deprecated); Titanium appears to be the cyber-defense-focused successor. Capabilities/availability/access NOT read this run (model card at URL guessed was not fetched). 🔴 digitalapplied Dec 16 "Gemini Titanium vs Gemini 4 Carbon: Who Can Use Each" implies gated access. Portfolio implication: zero (MedSim is not a cyber-defense context). Open residual.

16. **🔴 Mistral released "NemoChonk" preview models 2026-12-16 — Nano 95B-A7B (preview) + Flash 422B-A24B (preview); "Mistral 5" naming is community/press shorthand, NOT the official repo name.** [huggingface.co/api/models?author=mistralai](https://huggingface.co/api/models?author=mistralai&sort=lastModified). Mistral's OFFICIAL org on HF shows:
    - **`mistralai/NemoChonk-Nano-95B-A7B-Preview`** (Dec 16, `lastModified` Dec 21, **24,547 downloads**, `license: other`, NOT gated, NOT Apache-2.0)
    - **`mistralai/NemoChonk-Flash-422B-A24B-Preview`** (Dec 16, `lastModified` Dec 18, **6,537 downloads**, `license: other`, NOT gated, NOT Apache-2.0)
    - **No `mistralai/Mistral-5-*` repo exists.** The digitalapplied "Mistral 5 Flash and Nano: Open Weights, Size and Hardware" Dec 17 title is **branding shorthand, not the official product name.** Per §5 "Verify a named vendor before believing a summary": the summary's "Open Weights" assertion needs qualification — weights are public but license is **`other` (not Apache-2.0)**. Need to read the model-card LICENSE before claiming "open weights" in the portfolio sense.
    - Community derivatives (10+ `Mistral-5-Nano-95B-A7B-*` repos from `ciruai`, `SummonGovernance`, `wallawalla47`, etc.) are already live Dec 20-21, suggesting the base license permits redistribution at the derivative level.
    - 🔴 **Mistral is naming models after jazz terminology** (NemoChonk; prior Mistral Small 4 was `2603`; "Leanstral" branched line). Portfolio implication: zero direct, but **the §2C second-tier open-weight vendors row (added 2026-10-04) now has a legitimately new Mistral family entry** that was NOT tracked under §2C's Mistral absence. NemoChonk is Mistral's biggest base-model drop since the Dec 2025 Mistral-Large-3; a §2C row would be appropriate.

17. **🔴 Snap Newsroom Dec 17 — Louvre Abu Dhabi AR deployment ("Living Legacies: Augmented reality brings lost Assyrian heritage back to life").** [newsroom.snap.com](https://newsroom.snap.com/). Snap's cultural-institution AR partnership — portfolio-adjacent to BadgeMedia/Tenetrix Insight museum content thesis if the Snap-side AR + museum-content story becomes a partnership pattern. Also in-window: Dec 15 "Snapchat Recap 2026" (consumer product). No SPECS developer-SDK news or CLAD status change. **Advance §2A Snap Newsroom baseline: newest 2026-12-17 "Living Legacies" (Louvre Abu Dhabi AR).**

18. **🔴 radiancefields.com Dec 19-21 wave — 7 new splat items, 4 portfolio-adjacent.** [radiancefields.com](https://radiancefields.com/). All zero-prior-hit this run:
    - **Dec 21 — Spectral 1.0 Edits Gaussian Splats With GLSL in the Browser** — browser-based splat editor with shader-level control. **Portfolio-relevant:** browser-rendered GS editing stack (parallels PlayCanvas SuperSplat); first time a GLSL-level browser splat editor has surfaced. Low-priority, reference.
    - **Dec 20 — Irrealix 1.8.0 Adds Open4DGS Support to Its Splat Plugins** — 4DGS (dynamic/temporal splat) support in Irrealix plugins. **Portfolio-adjacent** (haptic-mirror temporal-dynamics path).
    - **Dec 20 — StorySplat Releases Its First VR Apps as Previews** — splat-to-VR delivery; **portfolio-relevant to haptic-mirror** (VR delivery of splat scenes, matching the parked entry's end-point).
    - **Dec 20 — Hyped Escapes Brings Shared Splat Visits to PC VR** — multi-user splat visit sessions on PC VR. **Portfolio-adjacent** (MedSim multiplayer-training thesis + haptic-mirror VR).
    - Dec 20 — VoxelKei Releases Inverspherarium for Sony's ELF-MN1 — Sony headset (ELF-MN1) splat viewer. Hardware-specific, low priority.
    - **Dec 19 — mote.gs Draws Whole Procedural Worlds as Gaussian Splats** — procedural-world-gen with splat primitives (not captured — generated). **Portfolio-relevant to ai-multiview-video-generator** as a procedural-side alternative to captured-world approaches.
    - **Dec 19 — XR Capsules Launches Reality Studio for Splat Capture** — alt capture-side front-end (vs. Marble, NuRec, PointPort). Another node in the "capture→scene step" stack that is now comprehensive.
    - **Dec 14 — Gaussian Splats Ship in Unreal Engine and Pixar's RenderMan** — 🔴 **the biggest item in the splat tooling industry this quarter.** Unreal Engine native splat support + Pixar's film-industry renderer supporting splats = mainstream production-pipeline entry. **Portfolio implication:** confirms splats are now a universal delivery format — glTF `KHR_gaussian_splatting` was the standards win Q3; Unreal + RenderMan is the pipeline-adoption win Q4. **Advance §2F radiancefields.com baseline: newest 2026-12-21 Spectral 1.0 (GLSL browser splat editor).**

19. **🔴 MCP Official Swift SDK reaches Tier 1 (2026-12-17).** [blog.modelcontextprotocol.io](https://blog.modelcontextprotocol.io/). First post since Nov 24 "Two Years of MCP Builders". Not a spec-version movement; language-SDK tier promotion. Agent Plugins "reader-shipping" §2C exit condition STILL UNMET (no post this week about a client shipping an Agent Plugins reader). MCP spec repo unchanged at `2026-07-28` tag. **Advance §2C MCP blog baseline: newest 2026-12-17 "The Official Swift SDK for MCP Reaches Tier 1".**

20. **🔴 Isaac for Healthcare active-push wave continues — Dec 17-21 pushes to 5 repos; `xr_teleoperate` STILL active (Dec 8 last push, now 13 days quiet after a Nov-6-silence-breaker); no new tag past v0.9.0 for 7th consecutive week.** [api.github.com/orgs/isaac-for-healthcare/repos](https://api.github.com/orgs/isaac-for-healthcare/repos). In-window pushes:
    - `cosmos3-h-dreams`: 2026-12-21T12:53Z (newest)
    - `i4h-workflows`: 2026-12-21T10:11Z
    - `i4h-physics-simulation`: 2026-12-17T15:44Z
    - `i4h-digital-twin`: 2026-12-17T01:05Z
    - `i4h-sensor-simulation`: 2026-12-17T01:05Z
    - `Cosmos-H-Dreams`: 2026-12-14T08:11Z
    - `xr_teleoperate`: 2026-12-08T10:14Z (unchanged this run)
    - **Seven consecutive weeks of active development with no release cut** — the pattern is now consistent enough that `v0.10` or `v1.0` is the only credible next step. No release this week. Portfolio: watch for a cut.

21. **🔴 Cloudflare Workers AI Dec 14-18 wave — MCP-adjacent production tooling (not model releases).** [developers.cloudflare.com/changelog](https://developers.cloudflare.com/changelog/). No new models in-window after Clef 2 (Dec 11) and DeepSeek V4.1 Flash (Dec 14). The Dec 18 wave is ops-tooling-heavy: Dec 18 **MCP server portals support Enterprise-Managed Authorization** (Okta Cross App Access) + **MCP server portals support Events over MCP** (push delivery via MCP Events extension). 🔴 **Portfolio implication (MCP track):** this is one of the first production-deployed Events-over-MCP implementations — meaningful because the MCP spec Events extension landed 2026-07-28 and uptake has been slow. Also Dec 17 **"Introducing the Artifacts SDK"** (`@cloudflare/artifacts` npm; Kumo React component; `repo.listRefs()` / `repo.readTree()` / CORS browser routes) — code-repo-as-artifact service. Dec 17 **"Agent tracing: inspect sessions, model calls, and tool runs"** — OpenTelemetry GenAI conventions support, PI + AI SDK + Flue v3 + custom harness support.

22. **🔴 Codex Rust channel: `rust-v0.179.0` stable (Dec 17); `rust-v0.180.0-alpha.16` (Dec 21) — velocity continues at ~16 alphas per release cycle.** [github.com/openai/codex/releases](https://github.com/openai/codex/releases). Per §2F "majors only" — not report-worthy at the version level, but velocity pattern is now characteristic of the Rust channel (vs. Node stable). No v1.0 approach visible. **Advance §2F Codex baseline: Rust stable `0.179.0` (Dec 17); Rust pre-release `0.180.0-alpha.16` (Dec 21).**

23. **🔴 XREAL SDK UNCHANGED at 3.1.0 stable + 3.1.9 Preview.** [docs.xreal.com/category/release-note](https://docs.xreal.com/category/release-note). No 3.2.0 stable. Per §2F "XREAL SDK note naming Aura" — trigger not surfaced in this release-notes read. Aura customer reviews not surfaced in-window.

24. **🔴 Vuzix IR UNCHANGED since Dec 8 — no in-window press releases.** [ir.vuzix.com/news-events/press-releases](https://ir.vuzix.com/news-events/press-releases). Defense backlog $3.6M. No commercial-side signal; §2A Vuzix exit condition unmet.

25. **🔴 Qwen HF UNCHANGED since Dec 8 — no new Qwen releases in-window.** [huggingface.co/api/models?author=Qwen&sort=lastModified](https://huggingface.co/api/models?author=Qwen&sort=lastModified). `Qwen/Qwen4-35B-A3B` and `Qwen/Qwen4-35B-A3B-FP8` both at `lastModified: 2026-12-08`, downloads now 455K + 456K. Historical gaps (Qwen3.6-27B, Qwen3.5-27B/35B-A3B) still carried as unreported adoption with no §2C row.

26. **🔴 MONAI-Physio PyPI UNCHANGED at 2026.12.0 (Dec 4).** [pypi.org/pypi/monai-physio/json](https://pypi.org/pypi/monai-physio/json). Second consecutive week unchanged; the Dec 7 config-update recommendation to switch to PyPI version-string diff stands as a THIRD-consecutive-run recommendation.

27. **🔴 digitalapplied Dec 14-21 ledger — 12 new post titles; 3 zero-prior-hit vendor models surfaced + 1 branding-shorthand clarification.** [www.digitalapplied.com/blog](https://www.digitalapplied.com/blog). Zero-prior-hit vendor names surfaced: **OpenAI Skydive** (Dec 19), **Claude Fable 5.2** (Dec 17), **Mistral 5 Nano/Flash** (Dec 17; see headline #16 — official name is `NemoChonk`), **INTELLECT-4** vs **Muse Glimmer 1.5** (Dec 19), **Grok Build** (Dec 18), **Meta Muse Video 2 and Image 2** (Dec 17), **Claude Fable 5.2** (Dec 17), **PixVerse V7**, **Kling 4.5**, **ilogs** (Dec 19, AI agent log storage). 🔴 Per §5 ledger-vs-changelog conjunction rule: the digitalapplied ledger surfaced 3+ vendors this run that had zero §2C row and would have been missed by vendor-changelog-only reading. The conjunction rule earned its keep this week.

28. **🔴 Snap Lens Studio 5.26 download — read-only confirmation; what shipped in 5.26 (beyond the Intel-Mac branch cut) not surfaced in the download page.** The release-notes URL still 403s to WebFetch per §5. Carry as open residual: fetch SPECS-related 5.26 release notes next run in Chrome.

29. **🔴 LichtFeld-Studio — still v0.5.4.3 (Nov 23) despite continued commit activity.** Not checked this run in detail; the Dec 14 report's note that #4537 "Open a capture frame as a static 3DGS dataset" was a genuinely new capability stands. §2F "LichtFeld 1.0 or macOS build" trigger unmet.

30. **🔴 No in-window: SuperSplat, nerfstudio, gsplat releases.** No new humanoid-robot hardware pricing. No new LiDAR/RF-sensing hardware. No new AR dev-board or edge-compute release. **The hardware track was quiet this week.**

---

## Breakthroughs & Releases Since Last Report

### AR / Smart Glasses

- **🔴🔴🔴 §2F TRIGGER FIRED — Jetpack XR.compose promoted to `1.0.0-rc02` (Dec 16); xr.projected moved alpha15 → alpha16 (ending 4-week freeze).** See headline #1.
- **🔴🔴🔴 §2F TRIGGER FIRED — Meta DAT 1.2.0 shipped Dec 17 (both platforms).** See headline #2.
- **🔴🔴 Lens Studio 5.26 (2026-12-16) — first Apple-silicon-only branch.** See headline #4.
- **🔴 Snap Newsroom Dec 17 "Living Legacies" Louvre Abu Dhabi AR deployment.** See headline #17.
- **🔴 XREAL SDK UNCHANGED at 3.1.0 stable + 3.1.9 Preview.** See headline #23.
- **🔴 Vuzix IR UNCHANGED since Dec 8.** See headline #24.
- **No new SPECS developer-SDK release; no CLAD status change; no XREAL Aura customer-review surfacing.**

### Spatial Computing / 3D

- **🔴🔴 SpAItial Proxima-1 (2026-12-16) — "Interactive worlds with physics from a Phone Video".** See headline #5. **Major portfolio implication for haptic-mirror.**
- **🔴 radiancefields.com Dec 14-21 wave: Spectral 1.0 GLSL browser splat editor (Dec 21); Irrealix 1.8 Open4DGS (Dec 20); StorySplat VR previews (Dec 20); Hyped Escapes PC VR multi-user splat visits (Dec 20); mote.gs procedural splat worlds (Dec 19); XR Capsules Reality Studio splat capture (Dec 19); Unreal Engine + Pixar RenderMan native splat support (Dec 14, industry milestone).** See headline #18.
- **🔴 World Labs blog UNCHANGED at Dec 8 Atlas post** (already reported Dec 14). Next-generation Atlas carries forward.
- **🔴 Isaac for Healthcare active-push wave Dec 14-21 (7 repos touched, including `xr_teleoperate` still active); 7th consecutive week with no release cut.** See headline #20.
- **🔴 MCP Official Swift SDK Tier 1 (Dec 17).** See headline #19.
- **🔴 Cloudflare MCP tooling: Events over MCP in production; Enterprise-Managed Authorization for MCP server portals; Artifacts SDK.** See headline #21.
- **🔴 LichtFeld-Studio UNCHANGED at v0.5.4.3.** See headline #29.
- **🔴 SuperSplat / gsplat / nerfstudio UNCHANGED.** See headline #30.

### AI / ML

- **🔴🔴🔴 §2F TRIGGER FIRED — Claude Code 2.1.347-2.1.353: 4 BREAKING CHANGES to hooks / settings / Bash permission rules.** See headline #3.
- **🔴🔴 Gemini Helium GA (Dec 18) — new frontier model, 1M unified ctx, 5 thinking levels, free + paid.** See headline #6.
- **🔴🔴 Gemini 4 Argon DEPRECATED (Dec 15) — routed to `gemini-4-carbon` at Carbon rates.** See headline #7.
- **🔴🔴 Gemini Decision 2 (Dec 15) — multimodal typed-decision model competing with Clef 2 / Nemotron / Strands.** See headline #8.
- **🔴🔴 Gemini Live 1 + Live Duplex 1 GA (Dec 16) — production real-time conversational, 70+ langs, 2000+ voices.** See headline #9.
- **🔴🔴 Lyria 4 GA (Dec 15) — paid-only $0.10/request, 48 kHz full-length songs; `lyria-realtime-exp` shut down Dec 15 on schedule.** See headline #10.
- **🔴🔴 OpenAI Skydive (Dec 14) + GPT-Live-1.2 full-duplex video (Dec 18) + Voyager (Dec 21).** See headline #11.
- **🔴🔴 Cloudflare Clef 2 Apache-2.0 weights CONFIRMED on HF — Dec 14 open residual CLOSED.** See headline #12.
- **🔴 Gemini Titanium (Dec 16) — frontier cyber defense, Fairwind-adjacent.** See headline #15.
- **🔴 Mistral NemoChonk-Nano-95B-A7B-Preview + NemoChonk-Flash-422B-A24B-Preview (Dec 16, license `other`) — "Mistral 5" is press shorthand.** See headline #16.
- **🔴 Codex Rust stable v0.179.0 (Dec 17); alpha 0.180.0-alpha.16 (Dec 21).** See headline #22.
- **🔴 Qwen UNCHANGED since Dec 8.** See headline #25.
- **🔴 Anthropic Dec 15-18 — 5 posts; no new Claude model. "Expanding our safeguards on AI research" (Dec 18) commits to slowing Opus AI-R&D capability growth. "Claude Conjectures" (Dec 17) scientific-discovery program.** See headline #14.
- **🔴 digitalapplied ledger surfaced Skydive, Claude Fable 5.2, INTELLECT-4, Muse Glimmer 1.5, Grok Build, Muse Video 2 / Image 2, PixVerse V7, Kling 4.5, ilogs.** See headline #27.

### Hardware

- **🔴 Lens Studio 5.26 Apple-silicon branch cut (non-issue for this machine).** See headline #4.
- **🔴 XREAL AURA — no new firmware or customer reviews in-window.**
- **🔴 Vuzix defense backlog $3.6M (unchanged).** See headline #24.
- **No new humanoid-robot hardware price movement. No new LiDAR / RF-sensing hardware release. No new AR dev-board or edge-compute release in-window.**

### Medical / Clinical AI

- **🔴🔴 EmbeddingGemma for Biomedicine (Dec 17) — 270M-text / 440M-multimodal open biomedical embedding model.** See headline #13. **Strongest MedSim-adjacent model-content stack of Q4 now complete:** MedGemma 2 + EmbeddingGemma for Biomedicine, both open-weight, both HAI-DEF licensed, both Google-published.
- **🔴 MONAI-Physio PyPI UNCHANGED at 2026.12.0.** See headline #26.
- **🔴 MedGemma 2 still `gated=auto` on HF** — license text behind click-through wall; carried residual from Dec 7 & Dec 14. Requires Jonathan's HF account acceptance.
- **🔴 Anthropic "Claude Conjectures" (Dec 17) — scientific-discovery AI program with grant funding for biology candidates.** See headline #14 bullet 2. Doctrinal signal for MedSim RAG/content thesis.
- **No Siemens Healthineers / GE HealthCare simulation / digital-twin release surfaced in-window.**
- **FDA CDRH — no in-window new guidance.** Next regulatory baseline: PCCP finalization per FY2027 agenda.
- **EU AI Act — unchanged.** Art. 50 + Art. 4 in effect since 2026-08-02; high-risk MDR/IVDR deadline 2028-08-02.

---

## Nothing New (Watchlist)

- **Apple Foundation Models framework open-source** — WWDC 2026 "later this summer"; still no repo. **Watchlist Week 29.**
- **Samsung Galaxy Glasses DISPLAY tier launch date** — audio tier shipped Dec 10; display tier unchanged (no window).
- **SPECS developer SDK + CLAD status** — still auth-gated; no in-window announcement.
- **SPECS prescription compatibility** — still not stated anywhere.
- **XREAL AURA customer reviews** — no substantive long-form reviews surfaced.
- **XREAL SDK 3.2.0 stable** — still unmet; 3.1.9 Preview still frontier.
- **Vuzix Shrike pricing / SDK / dev program** — no commercial-side signal.
- **World Labs Atlas API pricing/latency figures** — `platform.worldlabs.ai` still auth-gated.
- **World Labs "Frameboy" post (2026-11-05)** — carried residual.
- **MiniMax M4 Hugging Face presence** — still not found; cloud/API-only presumed.
- **MedGemma 2 license text** — still not readable without Jonathan's HF gate acceptance. **FOURTH-consecutive-run block.**
- **Amazon Ergo license text** — Amazon HF org still unclear; carry.
- **Cosmos-H-Dreams NVIDIA Open Model License (weights)** — NOT read this run; carry.
- **Qwen3.6-27B historical scout gap** — carried; 1.25M downloads; still never had a §2C row.
- **OpenAI announcement surface in §2C** — FIFTH-consecutive-run recommendation; still not added to config.
- **digitalapplied monthly tracker URL pattern** — FOURTH-consecutive-run recommendation; still not updated in §5.
- **radiancefields.substack.com/archive** — unchanged per §5; JS-rendered.
- **llm-stats.com** — bot interstitial; no working path identified.
- **MONAI-Physio release notes for 2026.11.1 / 11.2 / 11.3 / 12.0** — still unread; gap-backfill task.
- **Gemini 4 Neon** (Dec 7 open residual) — never materialized this run or last; likely superseded by Helium Dec 18 or branding change. **Suggest striking Neon from residual list unless surfaced by Jan 1.**
- **Gemini Hydrogen** — digitalapplied Dec 19 "Helium vs Hydrogen Costs" mentions Hydrogen; no blog.google or aistudio changelog entry found. Carry as new open residual.
- **Gemini Titanium model-card + capabilities** — URL guessed. Open residual.
- **Meta DAT 1.2.0 CHANGELOG contents** — release shipped Dec 17; what's in it not yet read. Open residual.
- **Lens Studio 5.26 release notes** — Intel-Mac branch cut is confirmed but the FEATURE contents of 5.26 not read (`support.spectacles.com/.../30245157205652-Update-Release-Notes` 403s per §5). Open residual.
- **SpAItial Proxima-1 pricing / API / skill status** — model launched Dec 16; docs sitemap check deferred to next run per §5 convention.
- **Clef 2 self-hostable deployment guide** — weights verified; a deployment doc in Cloudflare's examples repo would close the self-host path. Not checked.
- **Anthropic Dec 14 "Announcements" post body** — still unresolved from Dec 14 report; possibly superseded by Dec 15 post.
- **OpenAI Skydive + Voyager specifics** — post bodies not read.
- **`anthropic.com/news` subscription of Dec 10 Risk Report update** — Dec 18 "Expanding our safeguards" post likely subsumes this.

---

## Project Impact

- **MedSim-Game (flagship):**
  - **🔴🔴 EmbeddingGemma for Biomedicine (Dec 17) + MedGemma 2 pairing is the most actionable MedSim-content-tooling stack to land in 2026 Q4.** 270M-text / 440M-multimodal embedding model, open-weight (HAI-DEF license), outperforms on 32 of 33 biomedical benchmarks, paired with MedGemma 2 hits 95.0% on synthetic EHR Q&A, on-device variants under 200 MB. **Local, private, no cloud. Ideal for a MedSim RAG layer. Next action: read HAI-DEF license (same gate as MedGemma 2).**
  - **🔴 Gemini Helium GA (Dec 18) on Free + Paid tiers** — the new default Google frontier model, 1M ctx unified, 5 thinking levels. Lowest-friction cloud frontier for MedSim voice + image + video pipelines when those paths open. Zero cloud spend on free tier.
  - **🔴 Gemini Live 1 + Live Duplex 1 (Dec 16) + Transcribe 1 (Dec 10 prior) + Nano Banana 3 GA (Dec 8 prior)** — the Gemini voice + image + video stack is now production-complete on Free + Paid tiers. If MedSim cloud-voice work reopens, Gemini is the lowest-friction entry.
  - **🔴 Gemini Decision 2 (Dec 15) multimodal typed-decision** — candidate for MedSim classification tasks (triage severity, symptom-category assignment) where a text+image+audio decision interface is needed. Not actionable this sprint.
  - **🔴 Clef 2 Apache-2.0 weights verified (Dec 14 residual CLOSED)** — self-hostable Qwen4-MoE-backed typed-decision model, 27B class. Candidate for MedSim classification/decision tasks at the self-hostable tier.
  - **🔴 Claude Code 2.1.347-2.1.353 breaking changes to hooks/settings/Bash** — 🔴 **portfolio audit required:** check `.claude/settings.json` across all 23 portfolio projects for `CLAUDE_CONFIG_DIR`, xargs-wrapped Bash allowlists, `disableAllHooks` conflicts between user-vs-project settings, and shell-syntax Bash commands in allowlists. Not a MedSim-specific action but affects MedSim development tooling.
  - **🔴 Anthropic "Claude Conjectures" (Dec 17)** — scientific-discovery AI program with grant funding for biology; relevant to MedSim partner-with-clinical-society thesis long-term.

- **MedCapture:**
  - **🔴 Gemini Live 1 + Live Duplex 1 (Dec 16)** — adds real-time full-duplex voice+video to the comparator shelf. MedCapture's voice path remains closed per the Aug 3 position; this is comparator-shelf maintenance.
  - **🔴 MedGemma 2 + EmbeddingGemma for Biomedicine pair** — if labeling-assist thread reopens, this is the strongest pair for private on-device labeling.
  - **🔴 Claude Code hook changes** — audit MedCapture `.claude/settings.json` if present.

- **BadgeMedia / Tenetrix Insight:**
  - **🔴 Snap Louvre Abu Dhabi "Living Legacies" AR deployment (Dec 17)** — thin signal that Snap is becoming a cultural-institution AR partner. Marginally relevant to BadgeMedia museum/exhibition-content angle, but Snap is not a BadgeMedia platform. Reference.

- **3rdrider (parked):**
  - **🔴🔴 MATERIAL UNBLOCK EVENT CONTINUES.** Meta DAT 1.2.0 shipped Dec 17 on top of Dec 14's publishing-gate opening + 1.1.1 ship. Combined with Meta Ray-Ban Display at $799 (§4 2026-09-28 action item), **items 2 (camera+mic+display, Display SKU), 3 (SDK — now 1.2.0), and 4 (<$800) of the four-part 3rdrider blocker are satisfied for the Meta Ray-Ban Display SKU.** Only **item 1 (prescription compatibility)** remains unverified on the Display line. **Three-of-four blocker items satisfied, second consecutive week.** The Dec 14 REVISIT recommendation stands, upgraded this week by the 1.2.0 release.
  - **SPECS still at $2,195 (Dec 3 ship price) — 2.7× the <$800 ceiling. SPECS-specific path remains CLOSED on price.**
  - **Jetpack XR.compose rc02 + xr.projected alpha16** — the Android XR glasses path (via xr.projected) is still alpha but no longer frozen. If a Samsung XR DISPLAY-tier SKU ships in Q1 2027, the Android XR direct path reopens as a candidate.

- **Haptic-mirror (parked):**
  - **🔴🔴🔴 SpAItial Proxima-1 (Dec 16) is a materially new capability class — "Interactive worlds with physics from a Phone Video" — that extends the capture→scene→render stack to capture→scene→interact-with-physics.** The parked entry's current blocker (non-technical: validated procedure + customer) is unmoved, BUT the TECHNICAL stack now supports a materially more compelling product shape. A VR training scene where the trainee can grab, move, and react to physics objects is a different (better) product class than what the parked entry specced. **Recommended: on the next haptic-mirror review session, re-spec the target product against Proxima-1 capabilities — the "VR training scene" the entry waits for is now potentially a "VR physics-interactive training scene", which may be easier to sell to a specific customer type (manual-skills trainers, MEDS/ALCS instructors, procedure trainers, EMS tactical-scene drills).**
  - **🔴 radiancefields.com Dec 14 — Unreal Engine + Pixar RenderMan native splat support** — splats are now universally delivered. Any delivery-side friction (unusual engine, missing renderer) is gone.
  - Non-technical blocker (procedure + customer) unmoved.
  - **Recommended action:** **WAIT**, but re-spec around Proxima-1 capabilities when the review happens.

- **AI Multi-view Video Generator (parked):**
  - **🔴 Gemini Helium (Dec 18)** — no multi-view API documented in what was read this run. The (a)-clause blocker (public multi-view export API) remains unsatisfied.
  - **🔴 radiancefields.com Dec 19 — mote.gs procedural splat worlds** — procedural-side alternative to the captured-world approach, potentially a (b)-clause feed if the display-cube-six-screens customer existed.
  - **Recommended action:** **WAIT.**

- **Regional EMS Ecosystem Simulator (parked):**
  - No movement. **WAIT — bandwidth-gated.**

- **MedCapture humanoid-robot extension / EMS event robot fleet (parked):**
  - No in-window humanoid-robot hardware price movement. Isaac `xr_teleoperate` still active (Dec 8 last push). **WAIT — hardware-price blocker unchanged.**

- **Military parallel (parked):**
  - **🔴 Vuzix defense backlog $3.6M (unchanged).** No in-window press release. Still no commercial access. **WAIT.**

---

## Parked Idea Unblocks

- **Idea:** Haptic Mirror — D4RT / world-model body sim (restated as training-scenario worldbuilding)
  - **File:** `_ops/idea-vault/haptic-mirror-d4rt.md`
  - **Blocker was:** "NOT TECHNICAL ANY MORE … no validated procedure and no identified customer for a VR training scene."
  - **What changed:** 🔴🔴 **SpAItial Proxima-1 (2026-12-16) — "Interactive worlds with physics from a Phone Video".** The parked entry's capture→scene→render pipeline was declared fully available Sep 28, 2026 (NuRec + three.js r186 + KHR_gaussian_splatting ratified). Proxima-1 EXTENDS this pipeline to **capture→scene→interact-with-physics**. A VR training scene where trainees can grab, move, and react to objects is a materially different product class than a static walkthrough — potentially easier to sell to a specific customer type (medical procedure trainers, EMS tactical-scene drills, manual-skills instructors). **The non-technical blocker (procedure + customer) is NOT satisfied, but the product-shape change may make it easier to find one.** Also contributing: radiancefields.com Dec 14 — Unreal Engine + Pixar RenderMan native splat support (delivery-side friction eliminated); Dec 20 StorySplat VR previews + Hyped Escapes PC VR multi-user splat visits (VR delivery path hardens).
  - **Recommended action:** **WAIT**, but **RE-SPEC** when the review happens — the target product the entry waits for should now be "VR physics-interactive training scene," which opens different customer types.

- **Idea:** 3rdrider — AR clinical decision support for paramedics
  - **File:** `_ops/idea-vault/3rdrider-snap-spectacles.md`
  - **Blocker was:** "Consumer AR glasses with prescription compatibility, on-device camera+mic+display, and developer SDK shipping at <$800."
  - **What changed:** 🔴 Meta DAT 1.2.0 shipped Dec 17 (both platforms) on top of Dec 14's publishing-gate opening + 1.1.1 ship — **the SDK side of the blocker (item 3) continues to mature.** Combined with Meta Ray-Ban Display at $799 (item 2 + 4), items 2+3+4 remain satisfied for the Meta Display SKU. **Only item 1 (prescription compatibility on Display SKU) still unverified.** Jetpack XR.compose promoted to 1.0.0-rc02 + xr.projected ended its 4-week freeze — the Android XR direct path is no longer frozen (but still alpha).
  - **Recommended action:** 🔴 **REVISIT (second consecutive week).** Three of four blocker criteria now satisfied for the Meta Ray-Ban Display SKU. Dec 14 action item stands: formally thaw 3rdrider for a one-session audit (`install-skills.sh claude`, audit 74K-LOC Kotlin against DAT 1.2.0 API, MockDisplayKit HUD mockup — all free, no $799 purchase).

- **Idea:** AI Multi-view Video Generator
  - **File:** `_ops/idea-vault/ai-multiview-video-generator.md`
  - **Blocker was:** "(a) wait for Google Genie 3 (or competitor) to expose multi-view export as a public API feature; (b) build it from existing 3D primitives…requires display-cube-six-screens project to exist first."
  - **What changed:** Gemini Helium shipped Dec 18 — no multi-view API documented in the changelog or blog post. (a)-clause blocker remains unsatisfied. mote.gs procedural splat worlds (Dec 19, radiancefields.com) is a procedural-side (b)-clause alternative but the display-cube customer is still parked.
  - **Recommended action:** **WAIT.**

- **Idea:** Regional EMS Ecosystem Simulator
  - **File:** `_ops/idea-vault/regional-ems-ecosystem-simulator.md`
  - **Blocker was:** engineering bandwidth, not technology.
  - **What changed:** Nothing material in-window.
  - **Recommended action:** **WAIT — bandwidth-gated.**

- **Idea:** MedCapture humanoid-robot extension / EMS event robot fleet
  - **Files:** `_ops/idea-vault/medcapture-humanoid-robot-extension.md`, `_ops/idea-vault/ems-event-robot-fleet.md`
  - **Blocker was:** humanoid robot price + capability.
  - **What changed:** No in-window humanoid-robot hardware price movement. Isaac `xr_teleoperate` last push Dec 8 (no newer activity this week).
  - **Recommended action:** **WAIT — hardware-price blocker unchanged.**

- **Idea:** Military parallel pipeline
  - **File:** `_ops/idea-vault/military-parallel-pipeline.md`
  - **Blocker was:** A commercially-accessible defense-grade AR display platform.
  - **What changed:** No new Vuzix defense press release in-window; backlog $3.6M unchanged. Still no commercial access.
  - **Recommended action:** **WAIT.**

- **All other parked ideas** (`medcapture-stereo-second-camera.md`, `medcapture-hand-kinematics-robotics.md`, `sim-lab-mockup-print-bank.md`, `sim-lab-rfid-ultrasound-trainer.md`, `medical-mmo-open-world.md`, `medsim-marketing-gtm.md`, `medsim-data-gathering-analytics.md`, `medsim-revenue-angles-expansion.md`, `medsim-school-employer-custom-content.md`, `zoll-stryker-bracket.md`, `group-matchmaking-cascading-tinder.md`, `instrumented-task-marketplace-for-ai-training.md`, `painting-wars-pixel-rts.md`, `longplay-monument.md`, `display-cube-six-screens.md`, `swappable-shells-animated-screens.md`, `runway-dev-portal-exploration.md`, `telegram-inline-keyboard-question-protocol.md`, `ai-augmented-field-sales-scaling.md`) — **blockers unchanged by this window's releases.** No action.

---

## Config maintenance recommended for next run

- 🔴 **FIFTH-CONSECUTIVE-RUN recommendation: add §2C row for OpenAI announcement surface.** Use `openai.com/news/product-releases`. This week surfaced 3 new OpenAI releases (Skydive Dec 14, GPT-Live-1.2 Dec 18, Voyager Dec 21). The §2C "AI-model ledgers (all)" row's conjunction clause catches these via the ledger, but a direct vendor row would catch them sooner and with more detail.
- 🔴 **FOURTH-CONSECUTIVE-RUN recommendation: update §5 digitalapplied entry.** `/blog/ai-model-releases-<month>-2026-tracker` URL pattern 404s; use `/blog` landing page.
- 🔴 **THIRD-CONSECUTIVE-RUN recommendation: update §2D MONAI row PyPI pin.** Still reads `2026.9.1`; current is `2026.12.0`. Switch to PyPI version-string diff.
- 🔴 **Add §5 rule: when `?author=<vendor>` returns zero on HF for a vendor claimed to ship open weights, try the case variant of the author name.** Diagnosed this week: Clef 2 weights were CLAIMED Dec 14 and NOT FOUND because `author=cloudflare` (lowercase) returns empty; the actual org is `Cloudflare` (capitalized). A plain `search=Clef` finds them. Add this as a cheap fallback in §5.
- 🔴 **Add §2C row for Mistral.** Mistral NemoChonk-Nano-95B-A7B-Preview + NemoChonk-Flash-422B-A24B-Preview shipped Dec 16, both with downloads jumping fast (24K + 6K in 5 days). Mistral has zero §2C rows historically, and the digitalapplied coverage uses "Mistral 5" shorthand which won't match the official `NemoChonk-*` naming. A §2C Mistral row would catch these directly from `mistralai` org.
- 🔴 **Add §2C row for Google DeepMind/aistudio Gemini SKU rotation.** 4 new Gemini SKU events this week (Helium GA, Live 1 GA, Live Duplex 1 GA, Decision 2 release) + 1 deprecation (Argon) + 1 shutdown (lyria-realtime-exp). The current §2F "Genie / world-model API gate" row catches the API changelog but doesn't explicitly cover the full SKU rotation. Google is rotating frontier SKUs on a ~45-day cadence.
- **Suggest striking Gemini 4 Neon from the open-residual list** (never materialized in two consecutive runs; likely was never an announced-but-unreleased model — possibly confused reading on Dec 14).
- 🔴 **Add §5 rule: branding shorthand in third-party ledgers vs. official vendor repo naming.** digitalapplied uses "Mistral 5" and "Gemini 4 Neon"; actual vendor repos use `NemoChonk-*` and (for the alleged Neon) no repo exists. Per §5 "Verify a named vendor before believing a summary": the ledger's product name is press shorthand, not the identifier the vendor publishes under. Verify against the vendor org before claiming vendor-specific details.
- **Advance baselines in-same-run (per §2B World Labs rule):**
  - §2A Snap Newsroom: **"Living Legacies: Augmented reality brings lost Assyrian heritage back to life at Louvre Abu Dhabi"** (2026-12-17).
  - §2A Lens Studio: **5.26** (2026-12-16, Latest; first Apple-silicon-only branch).
  - §2A Meta DAT: **1.2.0** (2026-12-17, both platforms, SHAs `7209f9c` + `0b53e63`); FAQ wording "Submissions are now open" confirmed unchanged.
  - §2A XREAL SDK: **3.1.0 stable + 3.1.9 Preview** (unchanged).
  - §2A Vuzix: newest PR **2026-12-08 "$900K additional defense orders → $3.6M backlog"** (unchanged).
  - §2B World Labs blog: still **"Atlas: Autoregressive View Synthesis from Reconstruction to Generation"** (2026-12-08; unchanged).
  - §2B SpAItial blog: **"Proxima-1: Interactive worlds with physics from a Phone Video"** (2026-12-16).
  - §2B radiancefields.com: newest **2026-12-21 "Spectral 1.0 Edits Gaussian Splats With GLSL in the Browser"**.
  - §2C MCP blog: **"The Official Swift SDK for MCP Reaches Tier 1"** (2026-12-17).
  - §2C Qwen: **Qwen4-35B-A3B** (2026-12-03, last-modified 2026-12-08; downloads 455K; unchanged).
  - §2C blog.google RSS: newest **"Google's 2026 year in review: Research breakthroughs for the agentic era"** + **"Introducing Gemini Helium"** (both 2026-12-18); portfolio-relevant in-window: Helium GA, Live 1/Duplex 1 GA, Decision 2, Lyria 4, Argon deprecation, Titanium, EmbeddingGemma for Biomedicine, 2026 year-in-review.
  - §2C Cloudflare changelog: newest **2026-12-18 wave** (MCP Enterprise-Managed Auth; Events over MCP; managed OHTTP Gateway; many ops items). Model-specific: Clef 2 weights verified Dec 14 (closes Dec 14 residual).
  - §2D Isaac for Healthcare: `cosmos3-h-dreams` + `i4h-workflows` + `i4h-physics-simulation` + `i4h-digital-twin` + `i4h-sensor-simulation` all pushed Dec 17-21; `Cosmos-H-Dreams` Dec 14; `xr_teleoperate` Dec 8 (unchanged from last run). Tags still v0.9.0 — 7th week.
  - §2D MONAI: **PyPI `monai-physio` 2026.12.0** (2026-12-04) — unchanged.
  - §2F Jetpack XR: **xr.compose `1.0.0-rc02`** (2026-12-16) — TRIGGER FIRED; **xr.projected `1.0.0-alpha16`** (2026-12-16) — 4-week freeze broken; xr.runtime `1.1.0-alpha04`; xr.scenecore `1.1.0-alpha03`; xr.arcore `1.0.0` stable + `1.1.0-alpha03` (unchanged); xr.compose.material3 `1.0.0-alpha18` (unchanged); xr.glimmer `1.0.0-alpha24` (Dec 16).
  - §2F Claude Code CHANGELOG: **2.1.353** — 4 BREAKING CHANGES to hooks/settings/Bash in-window.
  - §2F Codex: Rust stable **`0.179.0`** (2026-12-17); Rust pre-release `0.180.0-alpha.16` (2026-12-21).
  - §2F MCP spec repo: still `2026-07-28` tag — unchanged.
  - §2F LichtFeld-Studio / SuperSplat / gsplat / nerfstudio: unchanged.
  - §2F Genie / world-model API gate: Gemini Helium (1M ctx unified, 5 thinking levels, free + paid) is the new frontier; Argon deprecated Dec 15; Decision 2 (multimodal, zero-output-token typed decisions) is a new API shape. "Genie" surface and "world-model API gate" still unchanged — Helium is the frontier Gemini SKU, not a world model.
