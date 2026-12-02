---
date: 2026-12-02
time: 09:07 CST
host: droplet
source: Claude-Capability Scout
title: Claude-Capability Scout — 2026-12-02
attachment: briefings/attachments/2026-12-02-150703-droplet-claude-capability-scout.md
attachment_name: scout-2026-12-02.md
---

Claude-Capability Scout — 2026-12-02

Most actionable finding: Claude Code 2.1.334 (12/01) drops auto-compact to ~400K on 1M-context models. Scout fleet (Opus 4.7[1m]) now compacts earlier — direct cost win, but validate with 'rg -F autoCompactTokens' if any scout depends on holding a full 1M window. Pricing/cost closeout: Sonnet 4.5 is hard-retired (11/30) AND Opus 4.8 fast mode is removed (11/30) — closes the Opus 4.8 tracking item carried from scout 2026-11-04. Run grep sweeps 'rg -F claude-sonnet-4-5' and 'rg -F speed.*fast' this week. Strategic: Claude Managed Agents beta on AWS Bedrock (14 regions); Anthropic delayed next frontier model 6+ weeks; unreleased Claude found theoretical post-quantum attack on ML-KEM/ML-DSA. 2 Claude Code versions (2.1.333 + 2.1.334) bundle ~364 bug fixes. MCP spec unchanged for 18 weeks.

0 parked ideas unblocked — 27 vault entries remain market/hardware/regulatory/money-gated.
