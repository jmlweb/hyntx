---
id: TSK-020
title: Fix: Engine failure notes bypass sanitizeReport and leak OLLAMA_HOST credentials into the Report
status: complete
priority: P3
tags: []
created: 2026-11-28
source: report/RPT-020
depends-on: []
started: 2026-12-28
completed: 2026-12-28
---

# Fix: Engine failure notes bypass sanitizeReport and leak OLLAMA_HOST credentials into the Report

## Description

### Description

The catch branch of `interpretReport` (src/engines/index.ts:63-72) appends engine error messages to `dataQuality.notes` without the `sanitizeReport` pass that the success branch gets (src/engines/index.ts:54). An `OLLAMA_HOST` such as `http://admin:secret@host:11434` therefore ends up verbatim in the rendered report, the JSON output and the HTML file (src/engines/ollama.ts:83). The Ollama HTTP body slice (src/engines/ollama.ts:95) and the claude stderr/stdout slice (src/engines/claude.ts:110) take the same path. The stderr notice in src/engines/disclosure.ts also prints the host with its credentials. Fix: sanitize the failure-path report and strip userinfo from the displayed host. See RPT-020.

## Acceptance Criteria

- [x] interpretReport sanitizes the note it adds when an engine is unavailable or fails (src/engines/index.ts catch branch)
- [x] OLLAMA_HOST userinfo never appears unredacted in dataQuality.notes or in the stderr data-destination notice
- [x] src/engines/index.test.ts covers a credentialed OLLAMA_HOST and asserts the password is absent from the returned Report
- [x] pnpm check && pnpm test pass

## Notes

## Learnings

- LRN-021: Strip URL userinfo textually, not with new URL(): invalid URLs still carry the password
## Progress Log

- [2026-11-28] Created
- [2026-12-28] Started
- [2026-12-28] criterion 1 — evidence: pnpm vitest run src/engines → 'sanitizes what a failing engine reports' failed before, passes after; withNote now returns sanitizeReport(...) (2026-12-28)
- [2026-12-28] criterion 2 — evidence: pnpm vitest run src/engines → index and disclosure credential tests pass; built CLI with credentialed OLLAMA_HOST → 0 files (stderr, JSON, HTML) with the password (2026-12-28)
- [2026-12-28] criterion 3 — evidence: src/engines/index.test.ts → 4 credentialed OLLAMA_HOST cases assert the password is absent from the serialized Report, all pass (2026-12-28)
- [2026-12-28] criterion 4 — evidence: pnpm check && pnpm test → clean, 641 tests passed on Node 22 (2026-12-28)
- [2026-12-28] Completed