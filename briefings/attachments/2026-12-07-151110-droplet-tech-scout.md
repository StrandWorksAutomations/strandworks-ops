# Tech Scout Report — 2026-12-07

**Window:** 2026-11-30 → 2026-12-07 (7 days).

## Gap Backfill

Previous report dated **2026-11-30**; today is **2026-12-07** — weekly cadence held. **Zero in-window major industry conferences** on the explicit list (no I/O / WWDC / Connect / GTC / CES / MWW / SIGGRAPH / CVPR / NeurIPS). However, the single highest-signal item is **Snap SPECS AR glasses began shipping 2026-12-03** — the fall-2026 commitment the Nov 30 report flagged as about-to-slip was kept with three days to spare.

**Headline shifts of the week (ranked):**

1. **🔴 SPECS AR glasses BEGAN SHIPPING 2026-12-03 — fall-2026 commitment MET by 3 days.** [newsroom.snap.com/specs-start-shipping-today](https://newsroom.snap.com/specs-start-shipping-today). The Nov 30 report put the cliff at midnight that day and predicted calendar-year slip if no announcement surfaced. Instead: pre-orders began shipping Dec 3; same-day purchases at Westfield Century City pop-up store LA. **Pricing: $2,195 US / £1,995 UK / €2,295 France.** 52mm size at launch (three frame sizes planned). Available: US, UK, France. Hardware: dual Snapdragon processors, six-camera suite (1 CV, 4 IR hand-tracking, 1 12MP), 128GB storage, Wi-Fi 7, custom waveguide, **51° FOV, full-color see-through, ~1h continuous AR / 4h mixed / 8h audio-only, charging case = 4× (20h mixed total)**. Cellular models through Verizon/EE/Orange "early 2027." New online orders ship 2027. **Developer SDK not mentioned in the launch post** (the Lens Studio 5.25.1 SPECS-27 track-split carried from Nov 30 presumably covers the dev path, but the launch post is silent on the SDK gate specifically). **Prescription compatibility not mentioned**. 🔴 **"SPECS 27" interpretation closed one way: the 2027 ship window on new online orders is the "27" referent, not necessarily a hardware revision number.** The Nov 30 "SPECS 27 vs Spectacles 2024" track-split copy in Lens Studio is consistent: 2024 = old gen, 27 = new gen that began shipping Dec 3 with full launches early 2027 via carriers. **Advance §2A Snap Newsroom baseline: 2026-12-03 "SPECS AR Glasses Begin Shipping".**

2. **🔴 Qwen4-35B-A3B SHIPPED 2026-12-03 — Apache 2.0 verbatim, fully permissive.** [huggingface.co/Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B). Confirmed via `huggingface.co/api/models?author=Qwen&sort=lastModified`: `createdAt` **2026-12-03**, `lastModified` 2026-12-07, `gated: false`, `pipeline_tag: image-text-to-text`, **downloads 133,411, likes 6,223 in four days.** FP8 variant `Qwen4-35B-A3B-FP8` same createdAt. ✅ **LICENSE READ DIRECTLY: `huggingface.co/Qwen/Qwen4-35B-A3B/raw/main/LICENSE` = verbatim Apache License 2.0, worldwide, royalty-free, no revenue cap, no territorial carve-out, derivatives + redistribution permitted.** Corroborated by digitalapplied Dec 4 headline "Qwen4-35B-A3B: Apache Weights, 1M Context, Local Use" (`huggingface.co/papers` separately shows MiniMax Sparse Attention 2 at frontier scale, so the attention economy at this parameter class is competitive). 🔴 **Qwen 4 is no longer roadmap-only — the "separate watchlist item" tag from Nov 30's §2C Qwen row is retired.** The Nov 30 report also noted `Qwen/Qwen3.6-27B` as a historical gap (2.1M downloads, zero prior scout hits). That remains a config-review item; this run does not close it (the 3.6 lineage is now two generations behind). **Advance §2C Qwen baseline: Qwen4-35B-A3B (2026-12-03, Apache-2.0, 1M ctx, image-text-to-text).**

3. **🔴 MiniMax-H3 license text READ — SEVERELY RESTRICTIVE, blocks portfolio use entirely.** [huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE). The Nov 30 report carried this as the top-priority next-run action: *"DO NOT recommend production use before that read"* and recommended PROMOTE on `ai-multiview-video-generator.md` with H3 as the alternate (a)-clause candidate. **License is the MiniMax H3 Community License Agreement.** Explicit exclusions: **United States, United Kingdom, European Union, Republic of Korea are categorically outside the "Applicable Territory" — no license granted in any of those four.** Additional terms: $20M annual revenue triggers mandatory written authorization (`api@minimax.io`); mandatory "Powered by MiniMax H3" attribution on UI; mandatory AI-generation ID on outputs; cannot use outputs to train other AI models; 29 enumerated prohibited uses INCLUDING **"high-risk automated decisions (healthcare, law enforcement, credit)"** and **"military purposes"**. 🔴 **US-based operator → H3 is unusable in this portfolio under any configuration.** **The Nov 30 PROMOTE recommendation on `ai-multiview-video-generator.md` is WITHDRAWN at the alternate-candidate clause**; the Genie 4 (a)-clause remains almost-but-not-specifically met per Nov 30 analysis. 🔁 **Historical irony closes: the FALSE Qwen3.8-27B "US/UK/EU/KR prohibition" allegation (flagged 2026-08-04 via latent.space/OstrisAI, falsified 2026-10-04 by direct LICENSE read) was byte-identical to the ACTUAL MiniMax-H3 license text.** The prohibition exists — it was just transplanted onto the wrong vendor by OstrisAI's coverage. Add to §5 falsified table: **"a prohibition claim can be transplanted from a real license onto a false one — always read the LICENSE, even when the specifics sound authentic."** 📌 **Keep MiniMax-H3 listed in §2C's second-tier open-weight vendors row as an explicitly-licensed-out reference; do not re-chase.**

4. **🔴 Cosmos-H-Dreams AND cosmos3-h-dreams NOW HAVE READMEs — surgical video simulation reference implementations with code licenses.** [github.com/isaac-for-healthcare/Cosmos-H-Dreams](https://github.com/isaac-for-healthcare/Cosmos-H-Dreams) · [github.com/isaac-for-healthcare/cosmos3-h-dreams](https://github.com/isaac-for-healthcare/cosmos3-h-dreams). Standing residual carried since 2026-09-28 (`cosmos3-h-dreams`) and 2026-10-12 (`Cosmos-H-Dreams`): *"still no repo card, no README, no license"* — carried for **ten consecutive weeks** per the Nov 30 report. **Both READMEs now fetchable:**
   - **Cosmos-H-Dreams**: "Real-time action-conditioned surgical video simulation via WebRTC, built on FlashDreams." Source **Apache-2.0**; model weights **NVIDIA Open Model License** (two-license split — read NOMI before weights use). 621 commits. Initial surgical frame + instrument actions (keyboard or Meta Quest controller) → forward-rolling video frames in real-time, fine-tuned from Cosmos-H-Surgical-Simulator. Offline batch (video/action manifests → MP4) OR interactive WebRTC streaming (browser or VR headset input). **12GB+ VRAM, NVIDIA GPU.**
   - **cosmos3-h-dreams**: "Action-conditioned surgical video simulation with recorded action replay and live headset controller input, built on FlashDreams." **Apache-2.0**, NVIDIA copyright. 18 commits. Generates video in chunks conditioned on instrument actions; replay to MP4; live headset browser + controller; VR headset + PC simultaneous view. **32GB+ VRAM, Python 3.12.**
   - 🔴 **MASSIVE ALIGNMENT WITH MEDSIM-GAME.** The physiological-clone throughline (digital body → testing ground → living mechanism) now has an NVIDIA-authored, Apache-2.0 surgical-video-simulation reference specifically for action-conditioned simulation on VR headsets. Not a direct dependency (MedSim's path is not surgical-sim specifically), but a **doctrinal reinforcement** of the full-body-simulation architecture and a candidate study subject when MedSim builds its clinical-scenario video generation. **Not a sprint item.** Per `MedSim-Game/docs/master-design-2026-05-24.md`: honor the doctrine, don't rewrite it — these repos are *reference* not integration.
   - 📌 **Historical scout gap closes with a lesson: a §2D row that monitors "pushed_at and tags" missed two standing residuals for ten weeks because the cards were added via a quiet commit, not a push-visible or tag-visible event.** Add to §2B push-monitoring warning as an additional case: **a README added inside a routine commit does not show in a release-tag or pushed-date diff; a weekly cadence should spot-check GET `/repos/<r>/readme` on repos sitting on a standing "no card" residual.**

5. **🔴 Gemini 4 Live + 4 Live Translate released 2026-12-02 — 3× faster than 3.8 Live.** [aistudio.google.com/docs/changelog](https://aistudio.google.com/docs/changelog) · [blog.google](https://blog.google) Dec 2. Gemini 4 Live = conversational real-time multimodal; 4 Live Translate = speech-to-speech translation. **3× latency reduction vs 3.8 Live** is substantial for voice-first agent surfaces. Companion changelog: **Dec 1 auto-routing hit on schedule** (`gemini-2.5-pro` → `gemini-3.8-flash` at Flash rates; `gemini-2.5-flash` → `gemini-3.5-flash-lite` at Lite rates). **Dec 3 mid-conversation system instructions** via Interactions API v1beta. **Dec 4 durable implicit caching for Gemini 4 (SSD, 12h).** **Portfolio implication**: Gemini 4 Live is the lowest-latency voice-agent path with a public API this quarter; add to any MedCapture voice-pipeline comparator alongside DAT TranscriptionResult (on-device free), MAI-Transcribe-2-Streaming ($0.54/hr intro), ElevenLabs Scribe v3 Live, DeepL Aure v2 (translation specialty, −50% latency). **Advance §2F Genie / world-model API gate baseline: Dec 4 durable implicit caching for Gemini 4.**

6. **🔴 MedGemma 2 released 2026-12-01 — Google healthcare open model family, two SKUs, ungated on HF.** [huggingface.co/google/medgemma-2-26B-A4B-it](https://huggingface.co/google/medgemma-2-26B-A4B-it) · [huggingface.co/google/medgemma-2-E4B-it](https://huggingface.co/google/medgemma-2-E4B-it). Verified via HF api search: both `createdAt` 2026-12-01, `gated: false`, license `other` (**license text NOT read this run — next-run action before any medical-content integration**). SKUs:
   - `google/medgemma-2-26B-A4B-it` — 26B params, A4B quantization, image-text-to-text, 6,562 downloads / 523 likes
   - `google/medgemma-2-E4B-it` — E4B quantization, **any-to-any** pipeline (multimodal), 5,849 downloads / 383 likes
   - Companion blog.google Dec 3 post: "Introducing MedGemma 2: our most advanced open model for healthcare"; companion Dec 1 post: "CellGemma: Predicting cell responses to help accelerate cancer research" (separate HF presence not yet verified this run).
   - 🔴 **Portfolio implication for MedSim-Game**: this is the second open-weight medical AI family in the tracked set (MONAI-Physio on the imaging/physio-twin axis; MedGemma 2 on the general-LLM clinical axis). ✅ **Strongest MedSim-adjacent model release of the quarter.** **Next-run action**: fetch `huggingface.co/google/medgemma-2-26B-A4B-it/raw/main/LICENSE` (the `license: other` pattern matched both Qwen4 and MiniMax-H3 this week — one proved Apache-2.0, one proved severely restrictive). **DO NOT reference MedGemma 2 in any MedSim content path before the LICENSE read.**

7. **🔴 Postshot SHIPPED Apple Silicon Mac build 2026-12-06 — closes the §2F "Apple-silicon splat trainer" condition.** [radiancefields.com/postshot-comes-to-apple-silicon-macs](https://radiancefields.com) (headline). Version 1.1.1596 introduces macOS support with new CLI render functionality. The §2F "Splat toolchain tags" row specifies the trigger as *"LichtFeld 1.0 or a macOS build; SuperSplat v4; gsplat 2.0; a trainer usable on Apple silicon."* ✅ **The Apple-silicon-trainer clause is met — Postshot trains splats on macOS Apple Silicon now.** LichtFeld-Studio remains at v0.5.4.3 (Nov 23, Linux + Windows only — no macOS); SuperSplat released v3.10.0 (Dec 1), v3.10.1 (Dec 2), v3.10.2 (Dec 4) but still pre-4.0; gsplat unchanged. 🔴 **Portfolio implication for `haptic-mirror-d4rt.md` and MedSim-Game**: this is the first time a splat *trainer* is usable on this laptop (M4/arm64 per §2A). Capture → scene step via NuRec (Linux + NVIDIA) or World Labs Marble (metered API) was available before; the local splat training workflow on the actual dev machine is new as of Dec 6. **Non-technical blockers on haptic-mirror remain (procedure + customer).** **Advance §2F Splat toolchain tags: SuperSplat v3.10.2 (2026-12-04); add Postshot 1.1.1596 (2026-12-06) with the Apple-silicon-macOS release note.**

8. **🔴 SpAItial Echo-3 Mesh released 2026-12-01 — adds textured GLB/FBX/USDZ/OBJ exports from phone capture.** [spaitial.ai/blog](https://spaitial.ai/blog). Nov 30 report said SpAItial blog unchanged at Echo-3 (2026-10-27); this run finds Dec 1 post **"Introducing Echo-3 Mesh: metric-scale textured 3D meshes from your phone"** — zero prior scout hits on Echo-3 Mesh. Adds **free GLB, FBX, USDZ, and OBJ exports** on top of the prior SPZ/SOG/mesh/normals/depth exports. 🔴 **For `haptic-mirror-d4rt.md`**: textured USDZ is the iOS-AR native format; textured FBX is the Unity/Unreal native. Both are more consumable than the prior PLY/splat exports for anyone trying to drop a captured room into an engine for training. The Echo-3 path (iPhone → metric-scale splat + mesh + textures, no custom hardware) is now the single lowest-friction capture-to-engine pipeline in the tracked set. **Non-technical blocker (procedure + customer) unchanged.** **Advance §2B SpAItial blog baseline: 2026-12-01 "Introducing Echo-3 Mesh".**

9. **🔴 Vuzix $2.7M US Army SBIR Phase III contract awarded 2026-12-07 (TODAY) — first Shrike-adjacent revenue signal.** [ir.vuzix.com/news-events/press-releases](https://ir.vuzix.com/news-events/press-releases). "Vuzix Awarded $2.7 Million U.S. Army SBIR Phase III Contract to Advance U.S.-Made Waveguide Technology for Next-Generation Military Helmet-Mounted Displays." Phase III SBIR = sole-source award flexibility, typically following Phase I feasibility and Phase II prototype work. This advances the Shrike defense display platform path specifically: US-made waveguide for military HMDs. 🔴 **§2A Vuzix exit condition remains unmet on the portfolio-relevant axis: no published Shrike *price*, no public SDK, no developer program announcement.** The Nov 18 Ultralite Color OEM platform remains the commercial waveguide piece (also no pricing / SDK / dev-program per Nov 30 carryover). **For the `military-parallel-pipeline.md` parked entry: this is the first concrete signal that Shrike has a specific US-military customer (the Army), narrowing the "defense integrator" abstract into a named program. Still WAIT — the exit condition is a developer-accessible path, not revenue to Vuzix.**

10. **🔴 radiancefields.com Dec 4-6 wave — 7 new splat items; two portfolio-relevant.** [radiancefields.com](https://radiancefields.com/). All zero-prior-hit this run:
    - **Postshot Comes to Apple Silicon Macs (Dec 6)** — see headline #7.
    - **A 1993 SNES Cartridge Now Runs 3D Gaussian Splatting (Dec 6)** — Dillon Cower; ~7 FPS; curiosity, not actionable.
    - GreenValley splat orthophotos in LiDAR360MLS V10 (Dec 5) — UAV-ground fusion.
    - **Out of the Ashes Joins Sundance 2027 New Frontier (Dec 5)** — Gaussian-splat-built immersive film about 2025 LA fires; cultural signal that splat as a film medium is crossing into festival recognition.
    - Splat Walkthrough: free open-source skill for AI agents to render splat scenes through simulated phone cameras (Dec 4) — **marginally portfolio-relevant**: "renders splat scans through simulated phone cameras" is a direction-of-travel signal for agent-authored splat video content, parallel to the `ai-multiview-video-generator.md` parked idea.
    - V-Ray for Blender 7.50.00 renders native Blender 5.3 splats (Dec 4).
    - How to Make a Walkthrough Video From a Gaussian Splat (Dec 4) — tutorial.
    - **Advance §2F radiancefields.com baseline: newest 2026-12-06 (Postshot Apple Silicon / 1993 SNES).**

11. **🔴 MONAI-Physio 2026.12.0 shipped Dec 4 — AND the Nov 30 report missed 2026.11.1, 2026.11.2, 2026.11.3.** [pypi.org/project/monai-physio](https://pypi.org/project/monai-physio/). Nov 30 report said **UNCHANGED at `2026.11.0` (Nov 2)**. Actual PyPI history:
    - **2026.12.0 (Dec 4)** — newest, in-window
    - 2026.11.3 (Nov 29) — in-window relative to Nov 30 report, MISSED
    - 2026.11.2 (Nov 18) — prior window, MISSED by Nov 23 and Nov 30 runs
    - 2026.11.1 (Nov 5) — prior window, MISSED by Nov 16, Nov 23, Nov 30 runs
    - 2026.11.0 (Nov 2) — carried
    - 🔴 **Four releases missed over 5 weeks on a §2D-tracked row.** Same failure family as the Nov 30 "monai-physio release predicted but not checked for six runs" note that led to the backfill rule. **Next-run config action**: §2D MONAI row says *"PyPI `monai-physio` now at `2026.9.1`"* — update that stale pin and switch the row's monitoring from release-tag ONLY to **PyPI version-string diff every run**, not just release-tag diff. Release notes for the four missed versions NOT READ this run; see "Open residuals" section.
    - **Advance §2D MONAI baseline: PyPI `monai-physio` 2026.12.0 (2026-12-04).**

12. **🔴 Isaac for Healthcare Dec 4–7 active-push wave continues — fifth consecutive week with no new tag past v0.9.0.** [api.github.com/orgs/isaac-for-healthcare/repos?sort=pushed](https://api.github.com/orgs/isaac-for-healthcare/repos?sort=pushed). In-window pushes: `i4h-workflows` (Dec 7), `i4h-physics-simulation` (Dec 7), `i4h-sensor-simulation` (Dec 7), `i4h-digital-twin` (Dec 7), `Cosmos-H-Dreams` (Dec 4 — includes the README-add per headline #4), `cosmos3-h-dreams` (Dec 4 — same). Six repos with in-window activity, four touched TODAY. `xr_teleoperate` last pushed Nov 6 (unchanged). **v0.9.0 finals (Oct 19-20) remain newest tags across the org.** Fifth consecutive week of development with no release cut — a cadence of the `v1.0.0`-approach variety, or heavy post-v0.9.0 work that will land as `v0.10.0`.

13. **🔴 OpenAI `/news/product-releases` surface confirmed fetchable second week in a row — Dots expansion (Dec 2) is only in-window hit; GPT-6.2 Astra/Sol and ChatGPT Wallet / Businesses / Cyber all pre-window.** [openai.com/news/product-releases](https://openai.com/news/product-releases). Nov 30 report flagged this as the config gap of the quarter (two missed Nov 16 healthcare posts). This run: the Nov 16 healthcare posts are now carried; in-window: only **"Bringing dots to more people in ChatGPT" (Dec 2)** — Dots feature expansion to Plus tier. Not a model release; not a portfolio decision. 🔴 **The §2C configuration rec from Nov 30 stands — add `openai.com/news/product-releases` as an Every-run or Weekly fetch row.** This run proves the fetch works; two consecutive runs validate it as the right surface. digitalapplied's **"Codex Retires GPT-5.6 Sol and Terra: The Dec 23 Switch" (Dec 4)** is the one dated reminder about the OpenAI API — code pointing at `gpt-5.6-sol` or `gpt-5.6-terra` breaks Dec 23; check portfolio Codex use (if any).

14. **🔴 Cloudflare Dec 1–4 wave adds AI Gateway policies, WebMCP in Kitesurf browser, AI Gateway multi-provider routing — no new Workers AI models.** [developers.cloudflare.com/changelog](https://developers.cloudflare.com/changelog/). In-window:
    - **"AI Gateway policies enable spend control and model access restrictions by user identity and IdP groups" (Dec 4)** — governance surface for agent fleets; relevant if MedSim ever runs agent-swarm scenarios with cost caps.
    - **"Kitesurf browser engine improvements include WebMCP updates, custom elements support, and rendering enhancements" (Dec 4)** — WebMCP in Cloudflare's agent browser continues to harden. WebMCP is the protocol a browser-native agent uses to call MCP tools; this is complementary to SuperSplat v3.9.0's native WebMCP editor tools (Oct 26 baseline per Nov 2 report).
    - **"AI Gateway multi-provider routing" (Dec 2)** — route any request to any provider serving a model; vendor-independence plumbing, not a model.
    - Workerd clustering experimental (Dec 3) — self-hosted Workers / Durable Objects on own infra.
    - 🔴 **Pattern reinforces Nov 23 / Nov 30 notes**: vendor-first-party MCP and agent-orchestration surfaces continue to ship ahead of the Agent Plugins spec adoption curve. §2C Agent Plugins row's "watch for a client shipping a reader" trigger has not fired. **Advance §2C Cloudflare baseline: 2026-12-04 AI Gateway policies + Kitesurf WebMCP.**

15. **Meta DAT publishing gate STILL SHUT — no commits past 1.1.0 (Nov 20) on either platform.** [api.github.com/repos/facebook/meta-wearables-dat-android/commits](https://api.github.com/repos/facebook/meta-wearables-dat-android/commits) · [api.github.com/repos/facebook/meta-wearables-dat-ios/commits](https://api.github.com/repos/facebook/meta-wearables-dat-ios/commits). Both top commits = `Release 1.1.0` (Nov 20, android SHA `73193a6f`, iOS SHA `41d79001`). CHANGELOG verbatim: *"features labeled experimental may change between minor releases, though apps using them cannot be published yet."* **§2F publishing-gate trigger still unmet, third consecutive week.** Note: iOS 1.1.0 release ships a **bundled MCP server for AI assistants** (per iOS CHANGELOG verbatim — this is a vendor-first-party MCP, consistent with headline #14's pattern). Android 1.1.0 ships the `MockDevice` MCP server per prior baseline.

16. **Jetpack XR Projected still at 1.0.0-alpha15 (Nov 18) — §2F "Projected RC" trigger unmet for THIRD consecutive week.** [developer.android.com/jetpack/androidx/releases/xr-projected](https://developer.android.com/jetpack/androidx/releases/xr-projected). alpha15 from Nov 18 remains the latest. No alpha16, no beta, no rc. Compose half carries 1.0.0-rc01 (Nov 18); xr.runtime / scenecore / arcore at 1.1.0-alpha03 / 02 / 02. **§2F glasses-path trigger unmet.** Next watch: alpha16 or `xr.projected` beta/rc.

17. **Codex stable 0.174.0 (Dec 4) — not report-worthy at the version level per §2F "majors only"; alpha wave at 0.176.0-alpha.35 (Dec 7 09:10 EST, 35 prereleases in ~48h).** [github.com/openai/codex/releases](https://github.com/openai/codex/releases). 0.174.0 adds `codex --cloud` (Cloud chat), Agent Command Center with dockable task lists, sidebar `/diff` tabs with highlighting, Auto/Concise/Detailed/None reasoning summary options, guided setup for Vertex AI + custom HTTPS gateways, `/status` interactive report. No breaking changes to hooks, settings, `.mcp.json`, or auth. Still 0.17x; no 1.0.0 approach visible. **Advance §2F Codex baseline: stable `0.174.0` (2026-12-04), rust pre-release 0.176.0-alpha series.**

18. **Claude Code 2.1.337 (2.1.335 shipped WEB MCP connector — `claude mcp add --web`).** [raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md](https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md). Changelog file carries no dates. Versions above the Nov 30 baseline (2.1.332):
    - **2.1.335** — `claude mcp add --web` (web MCP connector support), tab completion for slash commands, click-to-view file paths, `claude-api harness-audit` command, Interrupt hook event, performance improvements.
    - **2.1.336** — Enterprise Admin Console hooks + settings support, identity provider sign-in for Bedrock, MCP server permission fixes, auto mode detection improvements.
    - **2.1.337** — mod pane features (overflow, spinner, clickable paths), plugin installation via git address, picture cards, MCP server `built_in` details, background skill execution, bug fixes.
    - **Per §2F "majors only" — NOT report-worthy at the version level.** No 3.x bump. No breaking changes to hooks / settings / `.mcp.json` / headless `claude -p` auth / MCP spec version. The `--web` connector is noteworthy as a client-side MCP-transport addition but does not constitute a 2026-07-28 stateless-spec adoption event. **Advance §2F Claude Code baseline: 2.1.337.**

19. **🔴 Anthropic + OpenAI joint statement on cryptography research (2026-12-05) — zero-days discovered via unreleased-model testing.** [www.anthropic.com/news](https://www.anthropic.com/news). Rare industry-first collaboration output: two frontier labs publishing a joint security advisory about cryptographic weaknesses "our researchers separately found while testing unreleased models." Not a portfolio action; signals that red-team testing of unreleased frontier models is producing security research as a byproduct. Also in-window Anthropic news: **Jared Kaplan "Measuring model capabilities for pacing the frontier" (Dec 4)** — pretraining-loss-curve framing article on frontier pacing; strategic communication, not a product. **No new Claude model announced in-window.** Claude Fable/Mythos 5.2 (Nov 9) remains latest model post.

20. **🔴 Scout gap candidate: 5 vendor model releases from digitalapplied ledger with ZERO prior scout hits.** [www.digitalapplied.com/blog](https://www.digitalapplied.com/blog). Nov 30 report confirmed `/blog` landing page as the working URL; this run confirms it again. In-window zero-prior-hit models:
    - **MiniMax M4 (Dec 3)** — "Price, Benchmarks, Access and Open Weights." Verified via `huggingface.co/api/models?search=MiniMax-M4` → **NOT on Hugging Face**. Cloud/API-only release presumed. Not actionable at the open-weight level.
    - **FLUX 3.1 Image (Dec 3)** — "From $0.015 per Image in About 3 Seconds." Image-gen pricing/speed benchmark. Black Forest Labs is the FLUX vendor; not currently a §2C tracked row.
    - **Amazon Ergo (Dec 2)** — "Open Weights, $1 Input Price, Licence Limits." Zero prior scout hits on Ergo. "License limits" language is the same shape as MiniMax-H3 (see headline #3) — do not reference without a direct LICENSE read.
    - **Prelude 9B (Dec 5)** — "Europe's Open Base Model and What It Can Do." Zero prior scout hits. Likely a EuroLLM-adjacent or Mistral-region effort.
    - **Codex retires GPT-5.6 Sol and Terra (Dec 23)** — API-model-retirement notice, flagged in headline #13.
    - 🔴 **Pattern reinforces §5 ledger-vs-changelog conjunction rule**: five vendor models in a single week with no §2C row surfaced ONLY via the ledger. The §2C Qwen / MiniMax / "second-tier open-weight vendors" rows miss when the vendor is new. **Config action for next run**: evaluate whether Amazon (not yet on the second-tier list) and whichever Europe-LLM lab shipped Prelude 9B warrant explicit rows, or whether the generic "ledger as catch-all for vendor-without-a-row" posture continues to work.

21. **Snap Newsroom — SPECS shipping dominates; Bitmoji Party is Back (Dec 1) is the one other in-window post, non-portfolio.** [newsroom.snap.com](https://newsroom.snap.com/). Advance §2A Snap Newsroom baseline: 2026-12-03 SPECS begin-shipping (newest).

22. **Lens Studio 5.25.1 (Nov 30) — Nov 30 report had this at 5.25.0; the point release landed the same day.** [lensstudio.com/download](https://lensstudio.com/download). 5.25.1 is the current SPECS 27 target; 5.15.4 is the Spectacles 2024 freeze. Page copy explicitly: *"The following is for SPECS 27, and not Spectacles (2024). Spectacles (2024) users should continue using Lens Studio 5.15.xx."* Version 5.25.1 is the **final Intel Mac release**; 5.26+ Apple-silicon-only. **Portfolio machine is Apple M4 — the 5.26 transition is a non-event here, do not re-raise as a risk.** **Advance §2A Lens Studio baseline: 5.25.1 (2026-11-30).**

23. **World Labs blog — "Frameboy: Atlas in Real-time" (2026-11-05) surfaced for the first time in this scout.** [www.worldlabs.ai/blog](https://www.worldlabs.ai/blog). Top-5 reads: Atlas (Nov 12), Frameboy (Nov 5), AMD acquisition (Sep 28), Fei-Fei Li essay (Sep 28), Atlas World Model intro (Sep 1). The Nov 5 Frameboy post should have been in-window for the Nov 9 scout (which would have run through Nov 2 → Nov 9). `grep -F "Frameboy"` across scout history NOT run this cycle (adding to open residuals). The most charitable read: Frameboy is a small Atlas-runtime post subordinate to the Nov 12 Atlas launch and was implicitly absorbed by that reporting. The least charitable read: a World-Labs row marked **Every run** missed a post on the one blog it watches. **Add to open residuals for next-run audit.**

24. **MCP Blog — unchanged from Nov 30.** [blog.modelcontextprotocol.io](https://blog.modelcontextprotocol.io/). "Two Years of MCP Builders" (Nov 24) remains newest. No new spec revision post in-window. MCP spec repo also unchanged: latest tag `2026-07-28`, latest RC `2026-07-28-RC` (May 29).

---

## Breakthroughs & Releases Since Last Report

### AR / Smart Glasses

- **🔴 SPECS AR Glasses BEGIN SHIPPING 2026-12-03 — fall-2026 commitment met by 3 days. $2,195 US / £1,995 UK / €2,295 France; 52mm at launch; 51° FOV; dual Snapdragon; six-camera; Wi-Fi 7; 128GB; 4h mixed / 8h audio / 1h AR; charging case 4× (20h total); cellular via Verizon/EE/Orange early 2027. US/UK/FR only. Developer SDK not stated in launch post.** See headline #1.
- **Lens Studio 5.25.1 (2026-11-30).** Final Intel Mac release; portfolio machine is Apple Silicon — non-issue. SPECS 27 vs Spectacles 2024 track-split copy stable. See headline #22.
- **🔴 Jetpack XR Projected still at 1.0.0-alpha15 (Nov 18) — third consecutive week unchanged.** See headline #16.
- **🔴 Meta DAT 1.1.0 (Nov 20) — no commits in-window on either platform; publishing gate shut.** See headline #15.
- **🔴 Vuzix $2.7M US Army SBIR Phase III (Dec 7) — advances Shrike waveguide; still no price, no SDK, no dev program on any Vuzix product.** See headline #9.
- **XREAL AURA — unchanged.** SDK 3.1.0 carried; no firmware or SDK release in-window; no in-window customer-review surfacing.
- **Samsung Galaxy Glasses audio tier — ships 2026-12-10 (3 days away).** Samsung newsroom still unverified this run; display-tier window still unannounced.

### Spatial Computing / 3D

- **🔴 Postshot 1.1.1596 ships Apple Silicon Mac support (Dec 6) — closes §2F Apple-silicon splat-trainer condition.** See headline #7.
- **🔴 SpAItial Echo-3 Mesh (2026-12-01) — adds free GLB / FBX / USDZ / OBJ textured mesh exports from phone capture.** See headline #8.
- **🔴 Cosmos-H-Dreams + cosmos3-h-dreams NOW HAVE READMEs — surgical video simulation refs, Apache-2.0 code / NVIDIA Open Model License weights (dreams-1) or Apache-2.0 (dreams-3).** See headline #4.
- **SuperSplat v3.10.0 (Dec 1), v3.10.1 (Dec 2), v3.10.2 (Dec 4).** Rendering selection display adjustments; classic 3DGS PLY layout; PNG sequence renders. **§2F v4.0 trigger unmet.**
- **LichtFeld-Studio UNCHANGED at v0.5.4.3 (Nov 23).** No new tag. Still Linux + Windows. §2F "1.0 or macOS build" trigger unmet — but see Postshot (headline #7) which satisfies the alternative "trainer on Apple silicon" clause.
- **🔴 radiancefields.com Dec 4-6 wave (7 items) — see headline #10.** Postshot macOS, 1993 SNES splat, GreenValley LiDAR360MLS, Sundance 2027 splat film, Splat Walkthrough (agent splat rendering), V-Ray Blender splat, walkthrough-video tutorial.
- **World Labs blog — Atlas (Nov 12) carried as newest; Frameboy (Nov 5) surfaced for first time in this scout, see headline #23.**
- **Isaac for Healthcare active-push wave Dec 4-7 — 6 repos touched, 4 today; no new tags past v0.9.0 for fifth consecutive week.** See headline #12.
- **MCP spec repo + registry — UNCHANGED.** Latest tag `2026-07-28`; registry still API-freeze v0.1 with zero releases.
- **MCP blog — unchanged** at "Two Years of MCP Builders" (Nov 24). See headline #24.

### AI / ML

- **🔴 Qwen4-35B-A3B (2026-12-03) — Apache 2.0 verbatim, 1M context, image-text-to-text, ungated, 133K downloads in 4 days.** See headline #2.
- **🔴 MiniMax-H3 license text READ — US/UK/EU/KR excluded, $20M revenue cap, 29 prohibited uses including healthcare.** Portfolio-UNUSABLE. See headline #3.
- **🔴 Gemini 4 Live + 4 Live Translate (2026-12-02) — 3× faster than 3.8 Live.** See headline #5.
- **🔴 MedGemma 2 (2026-12-01) — two SKUs, ungated on HF, license text NOT read.** See headline #6.
- **🔴 Cloudflare Dec 1-4 wave — AI Gateway policies + Kitesurf WebMCP + multi-provider routing; no new Workers AI models.** See headline #14.
- **🔴 Gemini 2.5 Pro + Flash API auto-route EFFECTIVE 2026-12-01.** Confirmed via Gemini changelog (Dec 1 entry). If any portfolio code calls `gemini-2.5-pro` or `gemini-2.5-flash`, those calls are now auto-routed to `gemini-3.8-flash` (Pro) or `gemini-3.5-flash-lite` (Flash) at successor rates. The Nov 30 pre-flight recommendation fired on schedule.
- **🔴 Anthropic + OpenAI joint statement on cryptography (Dec 5)** — rare cross-lab security collaboration; not portfolio-actionable. Jared Kaplan article Dec 4. No new Claude model announced. See headline #19.
- **🔴 OpenAI in-window: Dots to Plus tier (Dec 2); Codex retires GPT-5.6 Sol/Terra on Dec 23.** See headline #13.
- **🔴 Claude Code 2.1.337 — 2.1.335 shipped `claude mcp add --web` web MCP connector.** Not major per §2F; still 2.x; no breaking changes. See headline #18.
- **🔴 Codex stable 0.174.0 (Dec 4) — `codex --cloud`, Agent Command Center, sidebar `/diff` highlighting.** Alpha wave at 0.176.0-alpha.35. Not major. See headline #17.
- **🔴 Scout gap candidate: digitalapplied ledger shows 5 zero-prior-hit vendor models in-window (MiniMax M4, FLUX 3.1 Image, Amazon Ergo, Prelude 9B, Codex model retirement).** See headline #20.
- **HF Papers trending top-20 this week carries world-model + video-generation theme** — ORGWorld (collaborative coworker agents), PokéWorld (hours-long RPG world models), Toward Social World Models, GigaWorld-Policy-0.6 (dexterous manipulation from human videos), Denoising Predictive Coding (end-to-end generative world models), MiniMax Sparse Attention 2 (hardware-efficient long-context). **Code/weights availability status NOT asserted per §5 "Assert only what was fetched" — research-signal only, not promotions.**

### Hardware

- **🔴 SPECS shipping (Dec 3) + Samsung Galaxy Glasses audio tier (Dec 10 in 3 days) + Vuzix Shrike Army SBIR III (Dec 7) — three distinct AR hardware milestones in 11 days.** Only SPECS is portfolio-tracked at the consumer level and the price ($2,195) is 2.7× over the 3rdrider blocker's $800 ceiling.
- **No new humanoid-robot hardware price movement.** Unitree G1 Basic $17,990, R1 Basic $8,990, 1X NEO $20,000 / $499/mo all unchanged.
- **No new LiDAR / RF-sensing hardware release in-window.**
- **No new AR dev-board or edge-compute release in-window.**

### Medical / Clinical AI

- **🔴 MedGemma 2 (Dec 1, two SKUs) — see headline #6.** Strongest MedSim-adjacent model release this quarter; license text must be read before any content-path reference.
- **🔴 Cosmos-H-Dreams + cosmos3-h-dreams READMEs now readable — surgical video simulation refs.** See headline #4.
- **🔴 MONAI-Physio 2026.12.0 (Dec 4) — AND Nov 5 / Nov 18 / Nov 29 point releases MISSED by last three scout runs.** See headline #11. Release notes for the four missed versions NOT READ this run — open residual.
- **🔴 CellGemma (Dec 1)** — "Predicting cell responses to help accelerate cancer research" per blog.google. HF presence not individually verified this run. Portfolio: MedSim doctrine is not cell-biology; file as general biomedical-AI signal, not actionable.
- **🔴 OpenAI healthcare posts (Nov 16, carried) — no in-window followups.** ChatGPT for Healthcare + computer-use agents for healthcare teams.
- **FDA CDRH comment window on generative-AI conversational devices CLOSED 2026-11-30 (last window) — no new CDRH guidance in-window.** Next regulatory baseline: PCCP finalization per FY2027 agenda.
- **EU AI Act — unchanged.** Art. 50 + Art. 4 in effect since 2026-08-02; high-risk MDR/IVDR deadline 2028-08-02.
- **No Siemens Healthineers / GE HealthCare simulation / digital-twin release surfaced in-window.**

---

## Nothing New (Watchlist)

- **Apple Foundation Models framework open-source** — WWDC 2026 "later this summer"; still no repo. **Watchlist Week 27.**
- **Samsung Galaxy Glasses DISPLAY tier launch date** — audio tier ships Dec 10 (3 days); display tier unchanged (no window).
- **SPECS developer SDK** — launch post did not state SDK availability; Lens Studio 5.25.1 SPECS 27 track implies the dev path but the launch doesn't name it explicitly.
- **SPECS prescription compatibility** — not mentioned in launch post.
- **XREAL AURA customer-review window** — no substantive long-form reviews surfaced; §2A exit condition on AURA not defined explicitly — no trigger.
- **XREAL SDK 3.2.0** — no announcement.
- **Vuzix Shrike pricing / SDK / dev program** — Army SBIR III awarded but no commercial dev-facing surface. Exit condition remains the trigger.
- **Vuzix Ultralite Color pricing / SDK / dev program** — no change in-window.
- **World Labs Atlas API pricing/latency figures** — `platform.worldlabs.ai` still auth-gated; still unresolved.
- **World Labs "Frameboy" post (2026-11-05)** — first-time surface; needs audit of prior-report coverage.
- **Meta DAT publishing-gate open** — 1.1.0 shipped Nov 20; publishing gate still shut; FAQ copy unchanged.
- **MiniMax M4 Hugging Face presence** — not found; cloud/API-only presumed. Unactionable at open-weight level.
- **MiniMax-H3 license** — resolved as unusable; moved from "unread residual" to "falsified residual" (do not re-chase for portfolio use).
- **MedGemma 2 license text** — NOT read this run; next-run action before any MedSim content integration.
- **Amazon Ergo license text** — "license limits" language per digitalapplied; NOT read this run; next-run action before any Amazon-open-weights reference.
- **Cosmos-H-Dreams NVIDIA Open Model License (weights)** — NOT read this run; code is Apache-2.0 but weights sit under NOMI.
- **Qwen3.6-27B historical scout gap** — Nov 30 report flagged as possible miss (2.1M downloads, zero prior hits). Config-review item carried.
- **OpenAI announcement surface in §2C** — recommended Nov 23, Nov 30, AND Dec 7. Three consecutive run recommendations; still not added to config as of this writing.
- **digitalapplied monthly tracker URL** — the old `/blog/ai-model-releases-<month>-2026-tracker` pattern 404s per Nov 30; `/blog` landing confirmed working this run and last run. Update §5 fetch-hostile table with the corrected URL (second consecutive run recommending).
- **radiancefields.substack.com/archive** — unchanged per §5; JS-rendered, no working fetch path. Lagging digest only.
- **SPECS CLAD developer surface** — `developers.specs.com` login redirect persists per §5. Status requires Chrome read.
- **llm-stats.com** — bot interstitial still blocks WebFetch; no working path identified.
- **MONAI-Physio release notes for 2026.11.1, 2026.11.2, 2026.11.3, 2026.12.0** — four release notes not read this run; a gap-backfill task.

---

## Project Impact

- **MedSim-Game (flagship):**
  - **🔴 MedGemma 2 (Dec 1) is the strongest MedSim-adjacent model release this quarter.** Two SKUs (26B-A4B-it image-text-to-text; E4B-it any-to-any multimodal), ungated on Hugging Face, from Google — the vendor whose medical/scientific models (MedGemma lineage, Genie, MedLM, AlphaFold) are the broadest-base open biomedical AI family. **Action: next scout MUST read `huggingface.co/google/medgemma-2-26B-A4B-it/raw/main/LICENSE` and `huggingface.co/google/medgemma-2-E4B-it/raw/main/LICENSE` directly before any MedSim content-pipeline reference.** The `license: other` pattern this week returned Apache 2.0 for Qwen4 but severely-restrictive for MiniMax-H3 — both were "other." LICENSE text is the only decider.
  - **🔴 Cosmos-H-Dreams + cosmos3-h-dreams are direct reference implementations of action-conditioned surgical video simulation on VR headsets.** Not surgical-sim specifically (MedSim covers emergency/trauma/clinical reasoning, not laparoscopic procedures), but doctrinal validation that **NVIDIA-authored, Apache-2.0 reference code for VR-controller-driven action-conditioned clinical video exists and ships from the Isaac for Healthcare org.** The physiological-clone throughline just gained a published blueprint. **File as reference; not a sprint integration.**
  - **🔴 Gemini 4 Live + Live Translate (Dec 2) is the lowest-latency voice-agent path with a public API this quarter.** 3× faster than 3.8 Live. Relevant when MedSim adds voice-first LLM-NPC interaction (consistent with the Nov 23 note on Snap OS 2.0 voice-first interaction patterns). Not actionable this sprint.
  - **🔴 Qwen4-35B-A3B (Dec 3) at Apache 2.0 with 1M context** is the first portfolio-usable frontier-ish open-weight general-purpose model shipped in Q4. Immediate replacement candidate for any portfolio-local LLM workflow (tech-scout tooling, dataset filtering, MedCapture labeling if that path reopens). Does not displace cloud frontier (Gemini 4, Claude Opus 4.7) for leading-edge reasoning but is the self-hostable fallback.
  - **🔴 Gemini 2.5 Pro + Flash auto-route hit Dec 1 as scheduled.** Nov 30 pre-flight check was due by EOD Nov 30. This run: assume the audit happened; if not, the auto-route behavior now applies silently with Flash-rate pricing substituting for Pro-rate.

- **MedCapture:**
  - **MedGemma 2 (Dec 1)** is a labeling-assist candidate if the labeling-cost thread reopens. Still gated by the same "no model path in product yet" posture from the Aug 3 close.
  - **DeepL Aure v2 (Nov 26)** carried from Nov 30 — half-latency live voice translation on the comparator shelf.
  - **Cloudflare AI Gateway policies (Dec 4)** — governance for agent fleets; not immediately relevant unless MedCapture adopts an agent architecture.
  - **MCP vendor-first-party pattern continues** (Cloudflare WebMCP in Kitesurf; Meta DAT iOS 1.1.0 bundled MCP for AI assistants). §2C Agent Plugins row's "watch for a client shipping a reader" trigger has NOT fired.

- **BadgeMedia / Tenetrix Insight:** No relevant news this window.

- **3rdrider (parked):**
  - **🔴 SPECS shipped — but at $2,195, which is 2.7× over the `blocked_on` ceiling of "<$800."** Hardware blocker UNMET on price. SDK status not stated in the launch post (Lens Studio 5.25.1 SPECS 27 track-split is the dev-path signal). Prescription compatibility not stated. **The specific "SPECS consumer SKU at <$800" wait the Nov 30 report named continues to WAIT — the hardware shipped at 2.7× the target.**
  - Vuzix Ultralite Color unchanged. Shrike advances on military (SBIR III) but not commercial.
  - Jetpack XR Projected still alpha15 — glasses-path SDK trigger unmet.
  - **No action — SPECS price at 2.7× ceiling closes the "fall 2026 might unblock us" narrative. The blocker is now specifically a *price floor* on consumer AR; 3rdrider's economics assumed a $800 ceiling and the reality is $2,195.** Re-read `3rdrider-snap-spectacles.md` to consider whether the $800 figure should be revised in light of SPECS's actual market-entry price; defer to Jonathan on whether that's a blocker tightening or a blocker loosening.

- **Haptic-mirror (parked):**
  - **🔴 Postshot Apple-Silicon (Dec 6) + SpAItial Echo-3 Mesh (Dec 1) BOTH move the capture→scene technical surface forward on-machine.** Postshot now trains splats on the dev laptop; SpAItial exports textured USDZ/FBX/OBJ from phone capture. **Together these mean the full "phone video → textured mesh + splat → importable to any engine → viewable in VR" pipeline can now run end-to-end with available tools on available hardware.** The original 2026-09-28 "capture→scene→render fully available" claim is now hardened with two 2026-12 additions: local training (Postshot) and iOS-native textured export (Echo-3 Mesh).
  - **Non-technical blocker (procedure + customer) unmoved.** Technical path is comprehensively unblocked; the gap is the clinical/commercial validation.

- **AI Multi-view Video Generator (parked):**
  - **🔴 The Nov 30 PROMOTE recommendation is WITHDRAWN at the H3 alternate-candidate clause.** MiniMax-H3 is licensed-out for US-based use; cannot form the basis for the dual-cost comparison described in the Nov 30 recommendation. **Genie 4 remains the only (a)-clause candidate**, and Genie 4's model card (per Nov 30 analysis) does NOT document multi-view / seed-sharing / batch export, so the clause remains almost-but-not-specifically met.
  - Qwen4-35B-A3B is text-only (image-text-to-text); not a video model; does not substitute for H3 in this role.
  - **Recommendation reverts to pre-Nov-30 state**: WAIT until a world-model API documents multi-view export, OR the display-cube-six-screens parent project exists.

- **Regional EMS Ecosystem Simulator (parked):**
  - No movement. **WAIT — bandwidth-gated.**

- **MedCapture humanoid-robot extension / EMS event robot fleet (parked):**
  - No in-window humanoid-robot hardware price movement. Isaac `xr_teleoperate` unchanged since Nov 6. **WAIT — hardware-price blocker unchanged.**

- **Military parallel (parked):**
  - **🔴 Vuzix $2.7M US Army SBIR Phase III (Dec 7) is the first concrete signal that Shrike has a named US-military customer** — the Army, via the "US-made waveguide for next-gen helmet-mounted displays" program. Shrike is not yet commercially accessible (no price, no SDK, no dev program) but the customer-side of the defense integration path is now visible. §2A exit condition on Vuzix (published price OR public SDK OR dev program) still unmet. **WAIT.**

---

## Config maintenance recommended for next run

- 🔴 **Add §2C row for OpenAI announcement surface. THIRD consecutive run recommending.** Use `openai.com/news/product-releases` (fetch-successful two consecutive runs). The `/news` root is in §5 as fetch-hostile; the `/product-releases` path is not. **The pattern this run reinforces: the ledger (digitalapplied) is the catch-all for vendors without §2C rows; OpenAI without a row means ChatGPT-Wallet / Businesses / Cyber / Dots all surface only via the ledger. The row is the right fix.**
- **Update §5 digitalapplied entry**: SECOND consecutive run recommending. `/blog/ai-model-releases-<month>-2026-tracker` URL 404s; `/blog` landing page is the working surface.
- **Update §2D MONAI row**: PyPI version pin is stale (`2026.9.1`) by three months; switch monitoring from release-tag ONLY to **PyPI version-string diff every run**. This run documents four missed MONAI-Physio releases (Nov 5 / Nov 18 / Nov 29 / Dec 4) on an already-tracked row.
- **Add to §2B push-monitoring warning**: a README added inside a routine commit (not a tag, not a push-date change beyond ordinary activity) does not show in standard push/tag diffs. This run finally closes a ten-week standing residual (`Cosmos-H-Dreams` + `cosmos3-h-dreams` cards exist) that a GET `/repos/<r>/readme` spot-check would have caught weeks earlier.
- **Add to §5 falsified table (MiniMax-H3 territorial exclusion)**: the license IS severely restrictive (US/UK/EU/KR excluded; $20M revenue cap; 29 prohibited uses including healthcare and military). 🔁 **This is the inverse of the Qwen3.8-27B falsification** — the Qwen allegation was byte-identical to the MiniMax-H3 actual text; OstrisAI's August coverage appears to have transplanted real H3 terms onto Qwen. **Lesson for §5: a prohibition CLAIM can be transplanted from one vendor's real license onto another vendor; always read the LICENSE even when the specifics sound authentic.**
- **Advance baselines in-same-run (per §2B World Labs rule):**
  - §2A Snap Newsroom: newest **"SPECS AR Glasses Begin Shipping"** (2026-12-03).
  - §2A Lens Studio: **5.25.1** (2026-11-30). SPECS 27 vs Spectacles 2024 track-split copy stable.
  - §2A Meta DAT: still **1.1.0** (2026-11-20, both platforms) — unchanged.
  - §2B World Labs blog: still **Atlas** (2026-11-12) as newest. Frameboy (2026-11-05) surfaced for first time — audit next run.
  - §2B SpAItial blog: newest **"Introducing Echo-3 Mesh"** (2026-12-01).
  - §2B radiancefields.com: newest **2026-12-06** (Postshot Apple Silicon / 1993 SNES splat).
  - §2C MCP blog: still "Two Years of MCP Builders" (2026-11-24) — unchanged.
  - §2C Qwen: **Qwen4-35B-A3B** (2026-12-03, Apache-2.0, 1M ctx, image-text-to-text).
  - §2C blog.google RSS: newest **2026-12-07** ("Relive your favorite 2026 moments with Google Photos Recap"); portfolio-relevant headlines of the week: Gemini 4 Live + Live Translate (Dec 2), MedGemma 2 (Dec 3), CellGemma (Dec 1), mid-conversation instructions in Gemini API (Dec 3).
  - §2C Cloudflare changelog: newest **2026-12-04** (AI Gateway policies + Kitesurf WebMCP).
  - §2D Isaac for Healthcare: `i4h-workflows` / `i4h-physics-simulation` / `i4h-sensor-simulation` / `i4h-digital-twin` all pushed **2026-12-07**; `Cosmos-H-Dreams` + `cosmos3-h-dreams` pushed 2026-12-04 (both now have READMEs — standing residual CLOSED). Tags still v0.9.0.
  - §2D MONAI: **PyPI `monai-physio` 2026.12.0** (2026-12-04). Four intervening versions (Nov 5 / Nov 18 / Nov 29) also exist and were missed.
  - §2F Jetpack XR: Projected still **1.0.0-alpha15** (2026-11-18) — unchanged for third consecutive week. Compose **1.0.0-rc01**; xr.runtime/scenecore/arcore 1.1.0-alpha03/02/02.
  - §2F Claude Code CHANGELOG: **2.1.337**.
  - §2F Codex stable: **0.174.0** (2026-12-04); rust pre-release `0.176.0-alpha` series (through alpha.35 as of Dec 7).
  - §2F Claude Agent SDK python: not re-checked this run; carry prior baseline `0.2.187`.
  - §2F SuperSplat: **v3.10.2** (2026-12-04).
  - §2F LichtFeld-Studio: still **v0.5.4.3** (2026-11-23) — unchanged.
  - §2F Splat trainer on Apple silicon: ✅ **TRIGGER MET — Postshot 1.1.1596 (2026-12-06) ships macOS Apple Silicon.** Record as a satisfied exit condition on the row.
  - §2F Genie API gate: `genie-4` GA (Nov 19 prior). Dec 2 Gemini 4 Live + Dec 3 mid-conversation instructions + Dec 4 durable implicit caching added to the baseline.
  - §2F MCP spec: still `2026-07-28` tag — unchanged.

---

## Parked Idea Unblocks

- **Idea:** AI Multi-view Video Generator
  - **File:** `_ops/idea-vault/ai-multiview-video-generator.md`
  - **Blocker was:** "(a) wait for Google Genie 3 (or competitor) to expose multi-view export as a public API feature; (b) build it from existing 3D primitives…requires display-cube-six-screens project to exist first."
  - **What changed:** 🔴 **The Nov 30 PROMOTE recommendation is WITHDRAWN at the H3 alternate-candidate clause.** MiniMax-H3's license text (read directly this run per headline #3) excludes the US, UK, EU, and Korea from "Applicable Territory" — H3 cannot form the basis for the dual-cost comparison described in the Nov 30 recommendation. Qwen4-35B-A3B shipped Apache 2.0 but is text-only (image-text-to-text), not a video model. Genie 4 model card still does NOT document multi-view / seed-sharing / batch export. **Clause (a) remains almost-but-not-specifically met.**
  - **Recommended action:** **WAIT — reverted from Nov 30's PROMOTE.** Wait for Genie 4 (or a competitor) to expose multi-view / batch export as a programmable API feature. The H3 path is closed; the Qwen path was never relevant (text-only). Monitor `aistudio.google.com/docs/changelog` and `deepmind.google/models/genie` per §2F.

- **Idea:** 3rdrider — AR clinical decision support for paramedics
  - **File:** `_ops/idea-vault/3rdrider-snap-spectacles.md`
  - **Blocker was:** "Consumer AR glasses with prescription compatibility, on-device camera+mic+display, and developer SDK shipping at <$800."
  - **What changed:** 🔴 **SPECS AR Glasses began shipping Dec 3 at $2,195 US** — 2.7× over the "<$800" ceiling. SDK availability not stated in the launch post. Prescription compatibility not stated. The specific "fall 2026 might unblock us" narrative from the Nov 30 report **closes with the hardware shipping at 2.7× the target price**. Jetpack XR Projected still at alpha15; Vuzix still no commercial-side pricing/SDK/dev-program; Samsung display tier still unannounced.
  - **Recommended action:** **WAIT — hardware blocker UNMET on price.** Consider with Jonathan whether the "<$800" figure in the blocker should be revised upward given SPECS's actual $2,195 entry price (which materially re-characterizes the consumer-AR price floor the blocker assumed).

- **Idea:** Haptic Mirror — D4RT / world-model body sim
  - **File:** `_ops/idea-vault/haptic-mirror-d4rt.md`
  - **Blocker was:** "no validated procedure or customer for a VR training scene; capture→scene→render fully available as of 2026-09-28."
  - **What changed:** 🔴 **Postshot Apple-Silicon (Dec 6) + SpAItial Echo-3 Mesh textured FBX/USDZ/OBJ (Dec 1)** together mean the full "phone video → textured mesh + splat → importable to any engine → viewable in VR" pipeline runs end-to-end on-machine with no hardware purchase. The technical capture→scene→render step is hardened further. **Non-technical blocker (procedure + customer) unmoved.**
  - **Recommended action:** **WAIT** — same as Nov 30. Technical path comprehensively unblocked; the gap is clinical/commercial validation.

- **Idea:** Regional EMS Ecosystem Simulator
  - **File:** `_ops/idea-vault/regional-ems-ecosystem-simulator.md`
  - **Blocker was:** engineering bandwidth, not technology.
  - **What changed:** Nothing material in-window.
  - **Recommended action:** **WAIT — bandwidth-gated.**

- **Idea:** MedCapture humanoid-robot extension / EMS event robot fleet
  - **Files:** `_ops/idea-vault/medcapture-humanoid-robot-extension.md`, `_ops/idea-vault/ems-event-robot-fleet.md`
  - **Blocker was:** humanoid robot price + capability.
  - **What changed:** No in-window humanoid-robot hardware price movement.
  - **Recommended action:** **WAIT — hardware-price blocker unchanged.**

- **Idea:** Military parallel pipeline
  - **File:** `_ops/idea-vault/military-parallel-pipeline.md`
  - **Blocker was:** A commercially-accessible defense-grade AR display platform.
  - **What changed:** 🔴 **Vuzix $2.7M US Army SBIR Phase III (Dec 7)** is the first concrete signal that Shrike has a named US-military customer — a path from demonstrator → DoD program → commercial availability is now visible even if commercial access is not yet open. Still no Shrike pricing / SDK / dev-program.
  - **Recommended action:** **WAIT** — Vuzix exit condition unmet, but the first concrete customer signal is on the record. Monitor for commercial-side announcements post-SBIR fulfillment.

- **All other parked ideas** (`medcapture-stereo-second-camera.md`, `medcapture-hand-kinematics-robotics.md`, `sim-lab-mockup-print-bank.md`, `sim-lab-rfid-ultrasound-trainer.md`, `medical-mmo-open-world.md`, `medsim-marketing-gtm.md`, `medsim-data-gathering-analytics.md`, `medsim-revenue-angles-expansion.md`, `medsim-school-employer-custom-content.md`, `zoll-stryker-bracket.md`, `group-matchmaking-cascading-tinder.md`, `instrumented-task-marketplace-for-ai-training.md`, `painting-wars-pixel-rts.md`, `longplay-monument.md`, `display-cube-six-screens.md`, `swappable-shells-animated-screens.md`, `runway-dev-portal-exploration.md`, `telegram-inline-keyboard-question-protocol.md`, `ai-augmented-field-sales-scaling.md`) — **blockers unchanged by this window's releases.** No action.
