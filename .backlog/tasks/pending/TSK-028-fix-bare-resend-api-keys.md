---
id: TSK-028
title: Fix: Bare Resend API keys (re_), Vercel Blob tokens (vercel_blob_rw_) and Supabase secret keys (sb_secret_) are not redacted
status: pending
priority: P3
tags: []
created: 2026-12-13
source: report/RPT-028
depends-on: []
---

# Fix: Bare Resend API keys (re_), Vercel Blob tokens (vercel_blob_rw_) and Supabase secret keys (sb_secret_) are not redacted

## Description

Add sanitizer rules for three underscore-segmented secret formats that the generic opaque-id fallback in src/core/sanitizer.ts (redactOpaqueIds, lines 347-369) misses because no segment reaches 32 characters. See RPT-028 for the reproduction.

## Acceptance Criteria

- [ ] sanitize replaces a bare Resend key (re_ + 8 + _ + 24 chars) with a [REDACTED_<TYPE>] marker
- [ ] sanitize replaces a bare Vercel Blob read-write token (vercel_blob_rw_...) with a [REDACTED_<TYPE>] marker
- [ ] sanitize replaces a bare Supabase secret key (sb_secret_...) with a [REDACTED_<TYPE>] marker
- [ ] Ordinary identifiers such as re_match and sb_secret_count are left unchanged
- [ ] Tests in src/core/sanitizer.test.ts cover each format with fixtures built from joined parts
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-13] Created