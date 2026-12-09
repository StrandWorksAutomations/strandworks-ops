---
date: 2026-12-09
time: 09:12 CST
host: droplet
source: Claude-Capability Scout
title: Claude-Capability Scout — 2026-12-09
attachment: briefings/attachments/2026-12-09-151248-droplet-claude-capability-scout.md
attachment_name: scout-2026-12-09.md
---

Claude-Capability Scout — 2026-12-09

Headline: AWS announced on-prem Claude via AI Factories at re:Invent (12/02) — Nitro v7 isolation, customer owns the data center, Opus/Haiku/Sonnet/Fable available, early adopters Forlex/Akbank/Petrobras. Changes nothing today on the solo-dev lens but materially shifts the answer to any hospital/sim-lab/EMS/academic buyer asking for data residency. Pairs with Managed Agents on Bedrock (12/01), self-hosted Managed Agents (11/12), EFS (11/23) and the new Terraform provider (12/03).

Also this week: Claude Code shipped 5 versions (2.1.335→340, 338 skipped). Key operational changes: /claude-api harness-audit skill (Headline #3 — run against _ops/lib/ and _ops/claude-scout/), claude -p + SDK now exit 1 on auto-mode-unchecked actions (Headline #2 — audit cron pipelines), worktree-removal bug fixed (direct fit for isolation:"worktree" scouts), recurring-task fix for */11 and */55 schedules, Linux /desktop, /plugin install <git address>, background skills with background:false frontmatter escape hatch, AOT-compiled binaries need 540KB stack on Linux.

Engineering-blog post 12/07 (Abby Sticha, 5-phase enterprise-agent methodology) + capabilities-measurement research 12/04 (Jared Kaplan, pretraining-loss-curve pacing, confirms next tier is capabilities-gated not calendar-gated).

0 parked ideas unblocked (27 remain gated). MCP spec 19 weeks unchanged. Share unlock 2026-12-15 lands in 6 days.
