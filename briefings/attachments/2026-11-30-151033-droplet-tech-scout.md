# Tech Scout Report — 2026-11-30

**Window:** 2026-11-23 → 2026-11-30 (7 days).

## Gap Backfill

Previous report dated **2026-11-23**; today is **2026-11-30** — weekly cadence held. **Zero in-window major industry conferences** on the explicit list (no I/O / WWDC / Connect / GTC / CES / MWW / SIGGRAPH / CVPR / NeurIPS). Modern Warfare Week closed Nov 19 (prior window); **still no Shrike pricing / SDK / dev-program coverage** surfaced this week either — same open §2A exit condition.

**Headline shifts of the week (ranked):**

1. **🔴 OpenAI announcement-surface gap confirmed — two Nov 16 healthcare posts MISSED by the Nov 23 run.** [openai.com/news/product-releases](https://openai.com/news/product-releases). The Nov 23 report wrote *"OpenAI developer changelog — 404 to WebFetch this run"* and recommended adding a §2C row; **this run's WebFetch on `openai.com/news/product-releases` returned content**, and two in-last-window posts are zero-prior-hit:
   - **"More ways to move care forward with ChatGPT for Healthcare" (2026-11-16)** — ChatGPT healthcare capabilities expansion.
   - **"Advancing computer-use agents for healthcare teams" (2026-11-16)** — healthcare-focused agent development.
   - Plus **"Introducing ChatGPT for Sales" (2026-11-17)** — new vertical.
   - `grep -F "ChatGPT for Healthcare"` / `"computer-use agents for healthcare"` across the scout's entire history → **zero hits**. Same failure family as GPT-6.2 (surfaced only via Codex release notes). 🔴 **The §2C config is still missing an OpenAI announcement row — recommendation carried from Nov 23 and now with concrete missed artifacts to justify it.** Fetch succeeded this run; the fetch-hostility flag on `openai.com/news` (§5) applies to the root `/news`, not to `/news/product-releases`. **Add the latter URL to §2C as an Every-run or Weekly fetch.**

2. **🔴 MiniMax-H3 video model surfaces — open-weight Genie 4 / Veo competitor with real downloads.** [huggingface.co/MiniMaxAI/MiniMax-H3](https://huggingface.co/MiniMaxAI/MiniMax-H3) · api verified: `createdAt` 2026-07-28, `lastModified` 2026-11-24, `gated: false`, `license: other (minimax-h3-community-license-agreement)`, **downloads 5,776,058, likes 7,513**, `pipeline_tag: image-text-to-video`. Tags include text-to-video / image-to-video / video-to-video / **text-to-audio-video** / **synchronized-audio-video** / **reference-to-audio-video**. Languages: Swedish, English, French, German, Spanish, Dutch. Shipped July 28; **zero prior scout hits on the base H3 video model across the scout's entire history** (only `MiniMax-H3-Image` was tracked, via the Nov 16 open item that closed this run — see #11). This is the same miss shape as Snap SPECS, MCP spec, and GPT-6.2: a major vendor artifact went unsurfaced because the scout watched the wrong adjacency. 🔴 **License unread this run** — `minimax-h3-community-license-agreement` is not SPDX-standard and can carry revenue/territorial caps (per the Kimi K3.1 Pro precedent). **Next-run action: `huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE` direct fetch, per §5 "Assert only what was fetched" — DO NOT recommend production use before that read.** If permissive, this is the first **open-weights** path to synchronized-A/V video generation in the portfolio, parallel to Marble (static-splat, metered) and Genie 4 (steerable video, $0.10/sec API). **Also surfaced in same org fetch:** `MiniMax-M3` family (M2/M2.1/M2.5/M3, lastModified Nov 19) and `MiniMax-M3.1-Flash` (~26 days ago) — none prior-tracked.

3. **🔴 digitalapplied ledger is back online — three more vendors with zero-prior-hit models + Gemini 2.5 deprecation reminder ONE DAY out.** [digitalapplied.com/blog](https://www.digitalapplied.com/blog). The Nov 23 report wrote *"digitalapplied AI model releases tracker — both guessed URLs 404'd … Need correct URL next run."* **Correct URL identified: `/blog` landing page carries the dated items** (the monthly-tracker URL pattern changed). In-window hits:
   - **"Which Model Answers Gemini 2.5 API Calls on December 1?" (2026-11-27)** — 🔴 **TOMORROW.** Confirms the Nov 2 Gemini changelog deprecation (2.5 Pro + Flash API auto-route from 2026-12-01). Any portfolio code calling `gemini-2.5-pro` / `gemini-2.5-flash` directly starts hitting the successor model on Monday; **check all Gemini client code and documented model IDs across MedSim-Game / MedCapture / tech-scout tooling before EOD today.**
   - **"DeepL Aure v2 Halves Median Live Voice Translation Delay" (2026-11-26)** — 50% cut in live voice translation latency. Zero prior scout hits. Expands the MedCapture voice-capture comparator shelf: DAT `TranscriptionResult` (on-device, free), MAI-Transcribe-2-Streaming (cloud, $0.54/hr intro), ElevenLabs Scribe v3 Live, Gemini 3.5 Transcribe voice-editing, now DeepL Aure v2 for *translation*.
   - **"How Fast Is Ternary Bonsai 2.5 on a Local RTX 4090?" (2026-11-24)** — 204 tokens/sec on consumer hardware, open-source. Zero prior scout hits.
   - **"Who Can Use GLM-5.4, and Why Does It Run 28 Layers Twice?" (2026-11-23)** — Z.ai GLM-5.4 architecture + access analysis. Zero prior scout hits.
   - Also in-window: Claude desktop artifact permissions (Nov 25), OpenRouter removed 125 ZDR routes (Nov 27), OpenAI matrix-mult GPU paper (Nov 26), AI-assisted Riemann proof Lean verification (Nov 22), AI-designed CPU (Nov 22), GPT-6.2 Sol in ChatGPT chat tab (Nov 23). **Classic §5 ledger-vs-changelog situation**: three vendor models (DeepL / Ternary Bonsai / GLM) without §2C rows would have gone unreported without the ledger. The §5 conjunction rule holds.

4. **🔴 Snap SPECS consumer SKU "fall 2026" window closes TODAY — no announcement.** [newsroom.snap.com](https://newsroom.snap.com/). Meteorological fall ends Nov 30. Newsroom top-5 in-window: Easy Lens CLI (11-18), Creator Advertising (11-18), Mutual Friends (11-17), Recap 2026 teaser (11-14), 30M subscriptions (11-04) — **no SPECS consumer-SKU ship date in any of them.** The Nov 23 report put the cliff at 7 days; cliff day is today. **Commitment slips calendar-year as of midnight local.** `support.spectacles.com/.../Update-Release-Notes` remains 403 per §5 (SNAP OS release notes still require Chrome). Carry **"SPECS 27" copy** from Lens Studio 5.25.0 download page as still-unverified (hardware generation vs software version string).

5. **🔴 FDA CDRH generative-AI conversational-device comment window closes TODAY (Nov 30).** [fda.gov/medical-devices/cdrh-news-and-updates](https://www.fda.gov/medical-devices/medical-devices-news-and-events/cdrh-new-news-and-updates). Per §2E monthly cadence. **No action triggered — MedSim-Game is a training simulator, not a device.** CDRH news in-window: Nov 25 Office of Supply Chain Resilience update; Nov 6 robotic-devices discussion paper (carried); Nov 5 cybersecurity + QMSR FAQ updates. No new AI-enabled-device guidance published. **The regulatory baseline that matters next: PCCP finalization per the FY2027 agenda (§2E).**

6. **🔴 Jetpack XR Projected still at 1.0.0-alpha15 (Nov 18) — §2F "Projected RC" trigger unmet.** [developer.android.com/jetpack/androidx/releases/xr-projected](https://developer.android.com/jetpack/androidx/releases/xr-projected). alpha15 shipped Nov 18 (last window); **no alpha16 or RC bump in-window.** Compose half remains at 1.0.0-rc01 (Nov 18); xr.runtime/scenecore/arcore 1.1.0-alpha03/02/02 unchanged. **§2F glasses-path trigger therefore unmet for a second consecutive week.** `androidx.xr.*` table top-level timestamp unchanged at Nov 18. Next watch: alpha16 or an `xr.projected` beta/rc bump.

7. **🔴 Codex 0.172.0 stable (Nov 24) + alpha wave 0.174.0-alpha.1-9 (Nov 24-27).** [github.com/openai/codex/releases](https://github.com/openai/codex/releases). 0.172.0 adds thread-link navigation from search/transcripts, slash-command argument completion, cross-platform remote-session preservation. 0.174.0-alpha.1-9 iterate fast (nine prereleases in four days). **Per §2F "majors only" — NOT report-worthy at version level**; still at 0.17x. **Advance §2F Codex baseline: stable `0.172.0` (2026-11-24), rust pre-release in the 0.174.0-alpha series.**

8. **🔴 Isaac for Healthcare active-push wave continues — 4 repos touched Nov 24-30, still no tag past v0.9.0.** [api.github.com/orgs/isaac-for-healthcare/repos?sort=pushed](https://api.github.com/orgs/isaac-for-healthcare/repos?sort=pushed). In-window pushes: `i4h-physics-simulation` Nov 30, `i4h-workflows` Nov 30, `i4h-digital-twin` Nov 27, `i4h-sensor-simulation` Nov 25. `Cosmos-H-Dreams` last pushed Nov 17 (prior window, still no repo card / README / license — carried residual). `xr_teleoperate` last pushed Nov 6. **v0.9.0 finals (Oct 19-20) remain newest.** Same work-in-flight signal as Nov 23, now five consecutive weeks of development with no release cut. **Next trigger: `v1.0` tag or a repo card on `Cosmos-H-Dreams`.**

9. **🔴 Cloudflare Nov 23-25 wave is MCP-and-agent plumbing, not Workers AI models.** [developers.cloudflare.com/changelog](https://developers.cloudflare.com/changelog/). In-window:
   - **"Introducing Search for Agents" (2026-11-25)** — makes a website searchable by AI agents without manually configuring a search integration.
   - **"Activate Cloudflare subscriptions from the CLI and MCP" (2026-11-25)** — users AND AI agents can activate Workers Paid / R2 via CLI or Cloudflare MCP servers (CLI billing autonomy for agents).
   - **"Send feedback from the Cloudflare CLI and MCP" (2026-11-23)** — `submit_feedback` tool via Cloudflare MCP server.
   - **Zero new Workers AI model entries.** Clef / Clef-flash unchanged. Inkling 2 Small weights home still unresolved.
   - 🔴 **Pattern reinforces the Nov 23 note**: vendor-first-party MCP surfaces (Cloudflare MCP + Easy Lens CLI + Meta DAT MockDevice MCP + Twinbly local MCP) continue to ship ahead of the Agent Plugins spec adoption curve.

10. **🔴 radiancefields.com Nov 28-30 wave — 7 new splat items; two are directly on-topic.** [radiancefields.com](https://radiancefields.com/). All zero-prior-hit this run:
    - **spark-shadow Adds Real-Time Gaussian Splat Shadows to Spark (Nov 30)** — **three.js-adjacent**: real-time shadowing of splats in Spark and three.js. Directly relevant to any splat scene rendered in MedSim's three.js stack.
    - **Immuch360 Brings Gaussian Splats to Quest 3, Android and PC (Nov 30)** — **VR-relevant for `haptic-mirror-d4rt.md`**: splat viewing on Quest 3/3S + Android + desktop with local-building options. Complements LichtFeld-Studio v0.5.4.3 VR viewing (Nov 23) on the viewer side; adds a mobile-XR path LichtFeld doesn't cover.
    - dashsplat Rebuilds a Tesla Drive in Gaussian Splats (Nov 30) — dashcam-footage splat reconstruction with self-calibrated cameras.
    - luma.gl 10 Folds Gaussian Splats Into Its Engine (Nov 29) — core-engine splat rendering.
    - DBS_SplatTrain 0.2.0 Adds Postshot Training in Nuke (Nov 29) — Postshot trainer alongside Brush for Nuke 17.
    - MipMap Link 1.4 Uses Gaussian Splats for Terrain Following (Nov 28) — Cesium splat tiles for route planning.
    - STUDIO DUCKBILL Makes the Aono River Walkable in a Browser (Nov 28) — WebGPU splat scene.
    - **Advance §2F radiancefields.com baseline: newest 2026-11-30 (spark-shadow / Immuch360 / dashsplat).**

11. **✅ MiniMax H3-Image license question CLOSED — not gated, `gated: false` on the parent-org page listing.** [huggingface.co/MiniMaxAI](https://huggingface.co/MiniMaxAI). Last week's Nov 23 report (and Nov 16 before it) carried this as an open residual: *"MiniMax H3-Image license verification — 401 on both LICENSE and api/models paths; unresolved per §5."* **The parent-org page explicitly lists MiniMax-H3-Image as non-gated** (14 days ago), alongside H3 (6 days ago), M3/M2/M2.1/M2.5 (11 days ago), H3-Image-PE (20 days ago), M3.1-Flash (26 days ago). The prior 401 on `api/models/MiniMaxAI/H3-Image` was an artifact — likely a model-id mismatch (`H3-Image` vs the canonical `MiniMax-H3-Image`). Per §2C Qwen precedent (401 proves nothing), the correct remedy was the org enumeration and that is now done. **Residual: license text still unread per #2 above — do not confuse "ungated access" with "ungated commercial use."**

12. **🔴 HuggingFace Papers trending this week is heavily world-model / 4D / spatial — per §2F Hugging Face papers keyword sweep.** [huggingface.co/papers](https://huggingface.co/papers). Standouts (upvote counts as reported):
    - **Reconsolidatable Streaming 3D Reconstruction** (Robbyant, **452** upvotes) — streaming 3D reconstruction with memory consolidation.
    - **EponaX: Recipes for Training and Deploying World-Action Models in the Real World** (Horizon Robotics, 104 upvotes).
    - **RoboScope Kit: Unified Interfaces for Fast and Scalable Embodied-AI Evaluation** (Shanghai Jiao Tong, 94 upvotes).
    - **BaseRSI: Recursive Self-Improvement of a Base VLM via Training-Free Harness Internalization** (CUHK Shenzhen, 81 upvotes).
    - **LongWM-Bench: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction** (NJU-LINK, 56 upvotes).
    - **MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera's Log Curve?** (MediaStorm, 50 upvotes).
    - **MemoRenderer: Code-Driven Generative World Rendering with Geometry-Aligned Memory** (16 upvotes).
    - **SuperNav-1.5: Structured Spatial Memory for Agentic Navigation Systems** (zju3dv, 25 upvotes).
    - **Jojo4D: Bundle Adjustment Strikes Back in Dynamic Scenes** (ETH Zürich).
    - **LeanWAM: Learning Latent World Action Models from Frozen Video Models** (UMich, 2 upvotes).
    - ⚠️ **Code / weights availability status NOT asserted** per §5 "Assert only what was fetched" — none of these were individually verified for release of code/weights this run. Treat as research-signal only; do not promote any as an unblock without a code-link verification.

13. **🔴 Potential historical scout gap: `Qwen/Qwen3.6-27B`.** [huggingface.co/api/models?author=Qwen&sort=lastModified](https://huggingface.co/api/models?author=Qwen&sort=lastModified&limit=10). `createdAt` **2026-04-21**, lastModified 2026-11-20, `gated: false`, pipeline_tag `image-text-to-text`, **2,163,463 downloads, 2,370 likes.** `grep -F "Qwen3.6"` across the scout's entire history → **zero hits.** The Nov 20 lastModified is a batch-update artifact (per §2B HF `lastModified` trap — Qwen3.5-27B, Qwen3.5-35B-A3B, Qwen2-VL-2B-Instruct, Qwen2-1.5B-Instruct all show the same Nov 20 timestamp) and is NOT a release. But the April createdAt is: **a 2.1M-download Qwen3.6 generation was never surfaced by this scout**. Carry as a config review item: `Qwen3.6` series should be in §2C's Qwen row as a tracked line, or the row's "query by name every run" discipline failed in May through October. Consistent with the earlier §2C note that Qwen4 is roadmap-only — the gap here is between 3.5 and 3.8 (not between 3.8 and 4).

14. **Lens Studio 5.25.0 track-split hardens — "Spectacles (2024) users should continue using Lens Studio 5.15.xx" is NEW copy.** [lensstudio.com/download](https://lensstudio.com/download). Version string unchanged from Nov 23 (5.25.0, released Nov 16). But the download page now carries an explicit **Spectacles 2024 / SPECS 27 track split**: Lens Studio 5.25.0 targets SPECS 27 + Snapchat + Camera Kit; Spectacles 2024 users stay on 5.15.xx. ⚠️ **This establishes SPECS 27 as the active hardware generation and Spectacles 2024 as a frozen legacy line** — a stronger signal about "SPECS 27" than any one copy element alone. Still unverified whether "27" denotes a 2027 ship, a hardware revision number, or a build target label; `support.spectacles.com/.../Update-Release-Notes` still 403 to WebFetch per §5. **Chrome read required to close "SPECS 27" interpretation.**

15. **Meta DAT publishing gate STILL SHUT — no change from 1.1.0 (Nov 20).** [raw.githubusercontent.com/facebook/meta-wearables-dat-android/main/CHANGELOG.md](https://raw.githubusercontent.com/facebook/meta-wearables-dat-android/main/CHANGELOG.md) · commits: [android](https://api.github.com/repos/facebook/meta-wearables-dat-android/commits) · [ios](https://api.github.com/repos/facebook/meta-wearables-dat-ios/commits). Both repos' top commit remains `Release 1.1.0` from 2026-11-20 (android SHA `73193a6`, iOS SHA `41d7900`). Changelog verbatim: *"features labeled experimental may change between minor releases. They can be built and tested against, though apps using them cannot be published yet."* **§2F publishing-gate trigger still unmet.** Carry as standing watchlist entry. No module left `[Experimental]`.

---

## Breakthroughs & Releases Since Last Report

### AR / Smart Glasses

- **🔴 Snap SPECS consumer SKU "fall 2026" window closes TODAY — see headline #4.** Fall ends Nov 30; no announcement.
- **Lens Studio 5.25.0 — track-split copy hardens; version unchanged.** See headline #14.
- **Snap Easy Lens CLI, Mutual Friends, Creator Advertising — unchanged from Nov 23 report.**
- **🔴 Jetpack XR Projected still at 1.0.0-alpha15 (Nov 18) — see headline #6.** §2F RC trigger unmet for a second week.
- **🔴 Meta DAT 1.1.0 — no commits in-window after Nov 20 release; publishing gate still shut — see headline #15.**
- **🔴 Vuzix — ZERO change in-window.** No Shrike pricing / SDK / dev-program post-MWW (MWW closed Nov 19 prior window). Ultralite Color unchanged (no price, no SDK, no dev-program). Nov 23 Friends With Holograms reseller carried; no subsequent press releases. §2A "every target has an exit condition" — both Vuzix OEM platforms sit at the same condition: **published price OR public SDK OR dev-program.** None.
- **XREAL AURA — unchanged.** SDK 3.1.0 carried; no firmware or SDK release in-window. No substantive customer reviews surfaced since the Oct 28 order-open.
- **Samsung Galaxy Glasses audio tier — ships Dec 10 (10 days away).** `news.samsung.com/global/category/products/galaxy` **timed out to WebFetch this run** — add to §5 next-run as a potentially-slow surface; if persistent, use a different authority. Display-tier window still unannounced.

### Spatial Computing / 3D

- **🔴 MiniMax-H3 (open-weight synchronized-A/V video model) — see headline #2.** `createdAt` 2026-07-28, 5.77M downloads, 7,513 likes, ungated, license unread. **Zero prior scout hits on base H3.**
- **🔴 radiancefields.com Nov 28-30 wave (7 items) — see headline #10.** spark-shadow (three.js splat shadows), Immuch360 (Quest 3 / Android / PC splats), dashsplat, luma.gl 10, DBS_SplatTrain 0.2.0, MipMap Link 1.4, STUDIO DUCKBILL.
- **LichtFeld-Studio — UNCHANGED at v0.5.4.3 (Nov 23, prior window).** [github.com/MrNeRF/LichtFeld-Studio/releases](https://github.com/MrNeRF/LichtFeld-Studio/releases). No new tag. Still Linux-only; §2F "1.0 or macOS build" trigger unmet.
- **SuperSplat — UNCHANGED at v3.9.2 (Nov 19, prior window).** [github.com/playcanvas/supersplat/releases](https://github.com/playcanvas/supersplat/releases). §2F "v4.0" trigger unmet.
- **World Labs blog — UNCHANGED.** Atlas (Nov 12) still newest post. `platform.worldlabs.ai` Atlas pricing/latency still unresolved (auth-gated per Nov 23). Release notes still at 2026-04-02 (Marble 1.1).
- **SpAItial blog — UNCHANGED.** Echo-3 + app launch (Oct 27) still newest.
- **🔴 Isaac for Healthcare active-push wave Nov 24-30 — see headline #8.** 4 repos touched; no v0.9+ tag; Cosmos-H-Dreams still no card/README/license.
- **MCP spec repo — UNCHANGED.** Latest tag still `2026-07-28`; latest RC `2026-07-28-RC` (May 29). No new revision in-window.
- **MCP blog — one new post in-window:** **"Two Years of MCP Builders" (2026-11-24)** — anniversary / community post. Not a spec revision. Nov 11 "A More Predictable Release Cycle" (prior window); Nov 10 "File Uploads and Downloads" early-stage extension (prior window).

### AI / ML

- **🔴 OpenAI "ChatGPT for Healthcare" + "computer-use agents for healthcare teams" (Nov 16) — see headline #1.** Zero prior scout hits; missed by Nov 23 run.
- **🔴 OpenAI "ChatGPT for Sales" (Nov 17).** Vertical play, parallel to healthcare.
- **🔴 digitalapplied ledger reaccessible — see headline #3.** DeepL Aure v2 (voice translation, −50% latency, Nov 26) + Ternary Bonsai 2.5 (local LLM 204 tok/s, Nov 24) + GLM-5.4 (Z.ai, Nov 23) all zero-prior-hit.
- **🔴 Gemini 2.5 Pro + Flash API auto-route from 2026-12-01 (TOMORROW).** Confirmed by digitalapplied Nov 27 article. The auto-route was announced via the Gemini changelog on Nov 2 and noted in the Nov 23 report; this is the final-call reminder. **Audit portfolio code for `gemini-2.5-pro` / `gemini-2.5-flash` model ID strings and test successor behavior before EOD today.**
- **🔴 Gemini API changelog — no new entries in-window** past Nov 19 (Genie 4 GA + Tool Retrieval preview + Neon GA + multimodal file-processing). [aistudio.google.com/docs/changelog](https://aistudio.google.com/docs/changelog). The field rested after the Nov 17-19 wave.
- **🔴 Google DeepMind blog — no distinct new items in-window.** Top-10 still carries the Nov 16-19 wave (Genie 4, Neon, Gemini Antigravity/MassSpec, quantum/formal-verification, weather datasets, Hydrogen, AlphaGenome 2, Carbon, Robotics 2.5, AlphaProof Code).
- **🔴 blog.google RSS — in-window headline moves: Nov 30 "model training control for Search Services History" (opt-out of AI training while retaining search/maps/shopping history), Nov 26 "15 years in Colombia" (AI education), Nov 24 cluster — "Humanity's First Exam and a Kaggle hackathon to test LLM reliability" (544-prompt reliability benchmark) + "Gemini 4 Neon builder showcase" + "Gemini + Golden State Warriors" + "India filmmakers w/ Google Flow" + "London King's Cross expansion"; Nov 23 cluster — "6 builders w/ Gemini 4 Hydrogen" + "Gemini Canvas features" + "A more tailored Google Search" (Personal Intelligence) + "Google Photos holiday updates" + "Introducing file slicing controls in the Gemini API". **"Humanity's First Exam" Nov 24 is a new Kaggle-hosted LLM-reliability benchmark**; not portfolio-actionable but worth flagging as a general reliability eval surface.
- **🔴 Cloudflare Nov 23-25 — see headline #9.** Search for Agents + CLI/MCP subscriptions + CLI/MCP feedback. No new Workers AI models.
- **🔴 Claude Code CHANGELOG now at 2.1.332** (over the Nov 23 baseline of 2.1.330). [raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md](https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md). No dates in the changelog file. Per §2F "majors only" — not report-worthy at the version level. No 3.x bump, no breaking changes to hooks / settings / .mcp.json / `claude -p` auth, no MCP spec version change.
- **🔴 Codex 0.172.0 stable (Nov 24) + 0.174.0-alpha.1-9 (Nov 24-27) — see headline #7.** Not major; thread-link nav + slash-arg completion + cross-platform remote-session preservation.
- **Anthropic news — in-window: Fable/Mythos 5.2 (Nov 9 prior) still newest model post.** No new model release. Oct 22 Agent Skills donation, Oct 27 drug-development, Oct 28 AI for Science expansion all carried. **IPO closed Nov 20 — corporate finance, not product.**
- **🔴 HF Papers week-of trending list is world-model / 4D / spatial — see headline #12.** Code status not asserted per §5.
- **🔴 Qwen3.6-27B potential historical scout gap — see headline #13.** `createdAt` April 21, 2.1M downloads, zero prior scout hits.
- **MiniMax M3 family (M2/M2.1/M2.5/M3, lastModified Nov 19) and M3.1-Flash — all ungated, downloads/likes not individually queried this run.** Zero prior scout hits on any. **Next-run action: enumerate via `huggingface.co/api/models?author=MiniMaxAI&sort=lastModified` for createdAt + downloads + license per each.**

### Hardware

- **Vuzix Shrike / Ultralite Color — UNCHANGED.** No pricing, no SDK, no dev-program on either OEM platform. See AR section above and headline #15 of the Nov 23 report.
- **No new humanoid-robot hardware price movement.** Unitree G1 Basic $17,990, R1 Basic $8,990, 1X NEO $20,000 / $499/mo all unchanged.
- **Samsung Galaxy Glasses audio tier ships Dec 10 (10 days).** Pre-orders live since Nov 12. Display tier still has no announced window.
- **No new LiDAR / RF-sensing hardware release in-window.**
- **No new AR dev-board or edge-compute release in-window.**

### Medical / Clinical AI

- **🔴 OpenAI ChatGPT for Healthcare + healthcare computer-use agents (Nov 16) — see headline #1.** Vertical-strategic signal; not actionable this sprint.
- **🔴 Isaac for Healthcare active pushes Nov 24-30 — see headline #8.** 4 repos; no new tag; Cosmos-H-Dreams still card-less.
- **MONAI-Physio — UNCHANGED at `2026.11.0` (Nov 2).** PyPI unchanged. Duke labelmap + pretrained-model licenses still not read; standing residual.
- **🔴 DeepMind weather-datasets (Nov 16) — carried, no in-window follow-up.**
- **🔴 FDA CDRH comment window closes TODAY Nov 30 — see headline #5.** No action for MedSim.
- **🔴 EU AI Act — unchanged.** Art. 50 + Art. 4 in effect since 2026-08-02; high-risk MDR/IVDR deadline still 2028-08-02. No new regulatory movement in-window.
- **No Siemens Healthineers / GE HealthCare simulation / digital-twin release in-window.**
- **Anthropic drug-development followup — no in-window post.** 2026-10-27 remains latest.

---

## Nothing New (Watchlist)

- **Apple Foundation Models framework open-source** — WWDC 2026 "later this summer"; still no repo. **Watchlist Week 26.**
- **Samsung Galaxy Glasses DISPLAY tier launch date** — audio tier ships Dec 10 (10 days); display tier unchanged (no window). Samsung newsroom timed out to WebFetch this run.
- **Snap SPECS consumer SKU date** — **fall-2026 window closes today Nov 30**; no announcement. Carry as "commitment slipped calendar-year" from next run.
- **"SPECS 27" copy** — unverified interpretation (hardware generation vs software version vs publishing-target label). Chrome read of Snap OS release notes required (fetch-hostile per §5).
- **XREAL AURA customer-review window** — no substantive long-form reviews surfaced; orders opened Oct 28. §2A exit condition on AURA not defined explicitly — no trigger.
- **XREAL SDK 3.2.0** — no announcement.
- **Vuzix Shrike pricing / SDK / dev program** — no change post-MWW (MWW Nov 19). §2A exit condition remains the trigger.
- **Vuzix Ultralite Color pricing / SDK / dev program** — same exit condition as Shrike; still no movement.
- **World Labs Atlas API pricing/latency figures** — `platform.worldlabs.ai` requires auth. Still unresolved.
- **Meta DAT publishing-gate open** — 1.1.0 shipped Nov 20; publishing gate still shut; FAQ copy unchanged.
- **FDA follow-up draft guidance on generative-AI conversational devices** — comment window closes TODAY; §2E monthly cadence applies.
- **Qwen4 open-weight sub-Max releases** — no new Qwen4 public weight in-window. Separately, `Qwen3.6-27B` surfaced as a possible historical gap (see headline #13).
- **MiniMax-H3 license text** — unread this run; next-run action is a direct `raw/main/LICENSE` fetch before any production use.
- **Cosmos-H-Dreams / cosmos3-h-dreams** — both pushed in-window (Nov 17 and Nov 13 respectively); still no repo card, no README, no tag.
- **Inkling 2 Small (Thinking Machines) weights home** — still unverified; no HF link; Cloudflare row unchanged.
- **OpenAI announcement surface in §2C** — recommended by Nov 23, and this run documents TWO missed Nov 16 healthcare posts to justify the add. Still missing from config as of this writing.
- **digitalapplied monthly tracker URL** — the old `/blog/ai-model-releases-november-2026-tracker` pattern 404s; `/blog` landing page is the working surface. Update §5 fetch-hostile table with the corrected URL.
- **radiancefields.substack.com/archive** — status unchanged per §5 (JS-rendered, no working fetch path). Lagging digest only.
- **SPECS CLAD developer surface** — `developers.specs.com` login redirect persists per §5; CLAD mentioned briefly on public page as *"lets AI design, build, and test a working Lens in Lens Studio, often from a single prompt"*. Status (still preview? open?) requires Chrome read.
- **llm-stats.com** — bot interstitial still blocks WebFetch; no working path identified.

---

## Project Impact

- **MedSim-Game (flagship):**
  - **🔴 MiniMax-H3 is the first open-weight synchronized-A/V video model in the portfolio-tracked set.** 5.77M downloads, 7,513 likes, ungated access. If the `minimax-h3-community-license-agreement` permits commercial use (unknown this run; direct `raw/main/LICENSE` read required per §5), this is a zero-marginal-cost alternative to Genie 4's $0.10/sec API (~$6.05/min on Standard) for scenario-video generation. **Action: next scout must read the license file directly BEFORE any content-pipeline decision references H3.** If permissive, add to the MedSim content-pipeline comparator shelf alongside Veo and Genie 4. If restrictive (revenue cap, territorial carve-out), note the restriction and continue with Genie 4 + Veo.
  - **🔴 Gemini 2.5 Pro + Flash API auto-route from 2026-12-01 (tomorrow).** **Pre-flight check required today**: grep the portfolio for `gemini-2.5-pro`, `gemini-2.5-flash`, `models/gemini-2.5-pro`, `models/gemini-2.5-flash` and either (a) migrate to a successor model ID (Gemini 4 Hydrogen recommended per cost — $1.50 / $7.50 per MTok), or (b) accept that your calls will be auto-routed and behave differently. If MedSim-Game or MedCapture or any tech-scout tooling calls 2.5 directly, this is the moment to switch rather than discover a behavior shift later.
  - **OpenAI "ChatGPT for Healthcare" + "Advancing computer-use agents for healthcare teams" (Nov 16)** — vertical signal from the second-largest frontier lab. Not actionable this sprint, but a strategic data point: OpenAI is building clinical-surface features that would compete with any MedSim-adjacent product. **Next-run action: fetch both posts directly to extract capability scope, API availability, PHI/HIPAA posture.**
  - **Isaac for Healthcare active-push wave** continues without a tag. `Cosmos-H-Dreams` (clinical soft-tissue world model) pushed Nov 17 (prior window) and still card-less. Not actionable this sprint.

- **MedCapture:**
  - **DeepL Aure v2 (Nov 26) halves live voice-translation latency** — expands the voice-capture comparator shelf. **Still no action required**; benchmark reopens only if a labeling-cost or voice-capture decision reopens.
  - **OpenAI healthcare computer-use agents (Nov 16)** — potential future competitor to any clinical workflow MedCapture might embed into. Strategic awareness only.
  - **Gemini document-slicing + Office/OpenDocument (Nov 18 prior window)** — ceiling unchanged; relevant if roadmap moves to document-assisted labeling.
  - **MCP vendor-first-party pattern continues**: Cloudflare CLI/MCP subscription activation + MCP feedback this week on top of Easy Lens CLI, DAT MockDevice MCP, Twinbly Local MCP from Nov 23 week. **File the pattern in the MedCapture / 3rdrider tech-radar: vendor-first-party agent surfaces continue to ship faster than the Agent Plugins spec is adopting.** §2C Agent Plugins row's "watch for a client shipping a reader" trigger has not fired.

- **BadgeMedia / Tenetrix Insight:** No relevant news this window.

- **3rdrider (parked):**
  - **🔴 Snap SPECS consumer-SKU "fall 2026" window closes TODAY.** If no announcement by midnight, the consumer-SKU commitment slips calendar-year. This is the specific wait the Nov 23 report named.
  - **Jetpack XR Projected still at 1.0.0-alpha15** — glasses-path SDK trigger unmet for a second week. Compose stable at rc01; Projected is the holdout.
  - **Vuzix Ultralite Color (Nov 18 prior) still has no price, no SDK, no dev-program.** Shrike same. Neither satisfies the 3rdrider blocker.
  - **No action — field is converging, hardware blocker unchanged; SPECS fall window closes today is the one date signal worth watching.**

- **Haptic-mirror (parked):**
  - **spark-shadow (Nov 30) + Immuch360 (Nov 30) + LichtFeld-Studio v0.5.4.3 (Nov 23 prior)** all progress the viewer side: spark-shadow adds real-time shadows in three.js; Immuch360 adds Quest 3 / Android viewing; LichtFeld adds OpenXR VR viewing. **Technical blockers remain fully closed; these are path-simplifications and platform-breadth, not categorical unblockers.** Non-technical blocker (procedure + customer) unmoved.

- **AI Multi-view Video Generator (parked):**
  - **Genie 4 model card does NOT document multi-view / simultaneous session / seed-sharing / batch export** — read directly this run (`deepmind.google/models/model-cards/genie-4/`). So the (a)-clause's *letter* — "multi-view export as public API feature" — remains categorically *almost* met and specifically *not* met. The Nov 23 PROMOTE recommendation stands; the "6 concurrent sessions on a shared seed" approach is still un-validated by the model card.
  - **🔴 MiniMax-H3 (Nov 23 visible, July 28 shipped) is an ALTERNATE unblock candidate** worth evaluating alongside Genie 4. If the community license permits commercial use, **6 parallel local inferences on a shared seed may be substantially cheaper than Genie 4's ~$36/min for a 1-minute cube clip**. Cost model inverts: Genie 4 is pay-per-second; H3 is pay-per-GPU-hour. **Add to the per-cube-clip cost comparison when the next idea-vault re-validation happens.**

- **Regional EMS Ecosystem Simulator (parked):**
  - No movement. **WAIT — bandwidth-gated.**

- **MedCapture humanoid-robot extension / EMS event robot fleet (parked):**
  - No in-window humanoid-robot hardware price movement. Isaac `xr_teleoperate` carried from Nov 6 (prior window). **WAIT — hardware-price blocker unchanged.**

- **Military parallel (parked):**
  - **No Vuzix Shrike pricing / SDK / dev-program post-MWW (closed Nov 19).** §2A exit condition remains the trigger. **WAIT.**

---

## Config maintenance recommended for next run

- 🔴 **Add §2C row for OpenAI announcement surface.** **Second consecutive run recommending this** (Nov 23 recommended; Nov 30 documents two missed Nov 16 healthcare posts). Use `openai.com/news/product-releases` (fetch-successful this run) as the Every-run or Weekly URL. The `/news` root is in §5 as fetch-hostile; the `/product-releases` path is not. This is the only concrete config action the scout needs to retain its §2C coverage.
- **Update §5 digitalapplied entry**: `/blog/ai-model-releases-<month>-2026-tracker` URL pattern 404s; the working URL is the `/blog` landing page. Record for the next ledger check.
- 🔴 **Add `huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE` as a single-shot next-run check** before any further H3 recommendation.
- **Flag Qwen3.6 as a possible historical scout gap** — the §2C Qwen row's "query by name every run" discipline needs re-verification; the family was never surfaced despite 2.1M downloads.
- **Consider promoting MiniMax to its own §2C row** (second-tier open-weight vendor, alongside Strands Labs / Liquid AI / Microsoft MAI / OpenBMB per the existing §2C second-tier row). Better: enumerate via `huggingface.co/api/models?author=MiniMaxAI&sort=lastModified` monthly, same cadence as Qwen.
- **Advance baselines in-same-run (per §2B World Labs rule):**
  - §2A Snap Newsroom: top headline still "Introducing Easy Lens CLI" (2026-11-18) — unchanged.
  - §2A Lens Studio: still 5.25.0 (2026-11-16) but ADD the Spectacles-2024 / SPECS-27 track-split note to the baseline description.
  - §2A Meta DAT: still 1.1.0 (2026-11-20, both platforms) — unchanged.
  - §2B radiancefields.com: newest **2026-11-30** (spark-shadow / Immuch360 / dashsplat).
  - §2B World Labs blog: still Atlas (2026-11-12) — unchanged.
  - §2B SpAItial blog: still Echo-3 (2026-10-27) — unchanged.
  - §2C MCP blog: newest **2026-11-24** ("Two Years of MCP Builders").
  - §2C blog.google RSS: newest **2026-11-30** ("model training control for Search Services History").
  - §2C Cloudflare changelog: newest **2026-11-25** ("Introducing Search for Agents" + "Activate Cloudflare subscriptions from CLI and MCP").
  - §2F Jetpack XR: Projected still **1.0.0-alpha15** (2026-11-18); Compose **1.0.0-rc01**; 1.x train on alpha02/03 — unchanged from Nov 23.
  - §2F Claude Code CHANGELOG: **2.1.332** (over 2.1.330 Nov 23 baseline).
  - §2F Codex stable: **0.172.0** (Nov 24); rust pre-release 0.174.0-alpha.1-9 (Nov 24-27).
  - §2F Claude Agent SDK python: not re-checked this run; carry 0.2.187 from Nov 23 as the carried baseline until next check.
  - §2F SuperSplat: still **v3.9.2** (Nov 19) — unchanged.
  - §2F LichtFeld-Studio: still **v0.5.4.3** (Nov 23) — unchanged.
  - §2F Genie API gate: `genie-4` GA (Nov 19 prior window). Next trigger clause remains open: Project Genie export of multi-view / camera paths.
  - §2F MCP spec: still `2026-07-28` tag — unchanged.
  - §2F AI-ledger (§5 fetch-hostile table): **digitalapplied `/blog` landing page confirmed working 2026-11-30**; `/blog/ai-model-releases-<month>-tracker` pattern deprecated.
- **Samsung newsroom timed out this run** — if timeout recurs next week, add to §5 fetch-hostile table. Not yet a documented pattern.

---

## Parked Idea Unblocks

- **Idea:** AI Multi-view Video Generator
  - **File:** `_ops/idea-vault/ai-multiview-video-generator.md`
  - **Blocker was:** "(a) wait for Google Genie 3 (or competitor) to expose multi-view export as a public API feature; (b) build it from existing 3D primitives…requires display-cube-six-screens project to exist first."
  - **What changed:** **Genie 4 model card confirms a STEERABLE SINGLE-VIEW interactive world over WebRTC, not a batch export of multi-view/fixed cameras**; the model card is silent on simultaneous-session seed-sharing. Clause (a) therefore remains *almost* met via Genie 4 (public API, world model, programmable camera) but not specifically met on the delivery shape. **Independently this run: MiniMax-H3 (open-weight, image-text-to-video + synchronized-A/V, 5.77M downloads, ungated access, community license unread) surfaces as an ALTERNATE (a)-clause unblock candidate** — if the community license permits commercial use, 6 parallel local inferences on a shared seed may deliver per-cube-clip cost well below Genie 4's $36/min API cost.
  - **Recommended action:** **PROMOTE to active-consideration stands (carried from Nov 23).** Add one zero-cost next-run step: **read `huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE` before any H3-based cost model**. Second zero-cost step: `huggingface.co/MiniMaxAI` enumerate to confirm MiniMax-H3's status and any revision history. Then compute the dual cost model (Genie 4 per-second API vs H3 per-GPU-hour local) for the 6-view / 1-minute scenario.

- **Idea:** 3rdrider — AR clinical decision support for paramedics
  - **File:** `_ops/idea-vault/3rdrider-snap-spectacles.md`
  - **Blocker was:** "Consumer AR glasses with prescription compatibility, on-device camera+mic+display, and developer SDK shipping at <$800."
  - **What changed:** **Nothing changed on the hardware blocker.** Snap SPECS consumer-SKU "fall 2026" window closes TODAY (Nov 30) with no ship-date announcement — the specific wait named in the Nov 23 recommendation is now failing. Vuzix Shrike / Ultralite Color still no pricing / SDK / dev-program. Jetpack XR Projected still alpha15. Samsung display tier still unannounced.
  - **Recommended action:** **WAIT** — hardware blocker unmoved; the SPECS fall-2026 window is slipping calendar-year as of today. Next-run should EXPLICITLY check whether the fall-2026 commitment appears on Snap's Q4 earnings or in any post-Nov-30 newsroom post.

- **Idea:** Haptic Mirror — D4RT / world-model body sim
  - **File:** `_ops/idea-vault/haptic-mirror-d4rt.md`
  - **Blocker was:** "no validated procedure or customer for a VR training scene; capture→scene→render fully available as of 2026-09-28."
  - **What changed:** **Nov 30 radiancefields wave extends viewer-side simplicity further**: spark-shadow adds real-time Gaussian splat shadows to Spark + three.js (relevant to any MedSim three.js splat render); Immuch360 brings splats to Quest 3 + Android + PC (adds mobile-XR viewing to LichtFeld-Studio's OpenXR desktop viewing). **Technical blockers remain fully closed; these are platform-breadth / rendering-fidelity simplifications, not categorical unblockers.** Non-technical blocker (procedure + customer) unmoved.
  - **Recommended action:** **WAIT** — same as Nov 23.

- **Idea:** Regional EMS Ecosystem Simulator
  - **File:** `_ops/idea-vault/regional-ems-ecosystem-simulator.md`
  - **Blocker was:** engineering bandwidth, not technology.
  - **What changed:** Nothing material in-window. DeepMind weather datasets (Nov 16 prior window) carried; not an unblocker.
  - **Recommended action:** **WAIT** — bandwidth-gated.

- **Idea:** MedCapture humanoid-robot extension / EMS event robot fleet
  - **Files:** `_ops/idea-vault/medcapture-humanoid-robot-extension.md`, `_ops/idea-vault/ems-event-robot-fleet.md`
  - **Blocker was:** humanoid robot price + capability.
  - **What changed:** No in-window humanoid-robot hardware price movement. Isaac `xr_teleoperate` last pushed Nov 6 (prior window).
  - **Recommended action:** **WAIT** — hardware-price blocker unchanged.

- **All other parked ideas** (`medcapture-stereo-second-camera.md`, `medcapture-hand-kinematics-robotics.md`, `sim-lab-mockup-print-bank.md`, `sim-lab-rfid-ultrasound-trainer.md`, `medical-mmo-open-world.md`, `medsim-marketing-gtm.md`, `medsim-data-gathering-analytics.md`, `medsim-revenue-angles-expansion.md`, `medsim-school-employer-custom-content.md`, `military-parallel-pipeline.md`, `zoll-stryker-bracket.md`, `group-matchmaking-cascading-tinder.md`, `instrumented-task-marketplace-for-ai-training.md`, `painting-wars-pixel-rts.md`, `longplay-monument.md`, `display-cube-six-screens.md`, `swappable-shells-animated-screens.md`, `runway-dev-portal-exploration.md`, `telegram-inline-keyboard-question-protocol.md`, `ai-augmented-field-sales-scaling.md`) — **blockers unchanged by this window's releases.** No action.
