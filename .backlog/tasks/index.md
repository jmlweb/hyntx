# Project - Task Index

## Stats

| Status | Count |
|--------|-------|
| Pending | 16 |
| Active | 0 |
| Blocked | 0 |
| Complete | 14 |

## Active Tasks

_No active tasks._

## Pending Tasks

| ID | Title | Priority | Tags | Created |
|----|-------|----------|------|---------|
| TSK-003 | Fix: Dev install fails on Node 22.0-22.17 despite documented Node 22 support | P4 |  | 2026-10-30 |
| TSK-006 | Fix: AWS temporary access key IDs (ASIA...) are not redacted | P4 |  | 2026-11-02 |
| TSK-010 | Fix: Huge --days values report 'No sessions found' (exit 2) instead of a usage error | P4 |  | 2026-11-07 |
| TSK-013 | Fix: Google OAuth client secrets (GOCSPX-), Stripe webhook secrets (whsec_) and Slack app tokens (xapp-) are not redacted | P3 |  | 2026-11-13 |
| TSK-014 | Fix: Permission suggestions ignore exact-command deny and ask rules such as Bash(docker ps) | P4 |  | 2026-11-16 |
| TSK-015 | Fix: Project filter misses the project name the report shows when it contains a dot | P4 |  | 2026-11-19 |
| TSK-016 | Fix: Bare Google OAuth access tokens (ya29.) are not redacted | P3 |  | 2026-11-22 |
| TSK-017 | Fix: Docker Hub access tokens (dckr_pat_) and GitLab tokens other than glpat- are not redacted | P3 |  | 2026-11-22 |
| TSK-019 | Fix: Databricks personal access tokens (dapi...) and Square access tokens (sq0atp-) are not redacted | P3 |  | 2026-11-25 |
| TSK-020 | Fix: Engine failure notes bypass sanitizeReport and leak OLLAMA_HOST credentials into the Report | P3 |  | 2026-11-28 |
| TSK-023 | Fix: Atlassian API tokens (ATATT3...) are only partly redacted, leaving long token fragments in the Report | P3 |  | 2026-12-04 |
| TSK-026 | Fix: New Relic user API keys (NRAK-) and HubSpot private app tokens (pat-na1-) are not redacted | P3 |  | 2026-12-07 |
| TSK-027 | Fix: A stored daily history point missing turns or toolCalls is never replaced, freezing that day in daily.json and Report.daily | P4 |  | 2026-12-10 |
| TSK-028 | Fix: Bare Resend API keys (re_), Vercel Blob tokens (vercel_blob_rw_) and Supabase secret keys (sb_secret_) are not redacted | P3 |  | 2026-12-13 |
| TSK-029 | Fix: OLLAMA_HOST without a port resolves to port 80, so the Ollama-documented OLLAMA_HOST=0.0.0.0 breaks --engine ollama | P3 |  | 2026-12-13 |
| TSK-030 | Fix: An unreadable daily.json is replaced by the current run, losing stored history, while the report claims a .corrupt copy was kept | P4 |  | 2026-12-16 |

## Recently Completed

| ID | Title | Completed |
|----|-------|-----------|
| TSK-025 | Fix: ssh-keygen passphrases passed with -N or -P are not redacted | 2026-12-13 |
| TSK-024 | Fix: AWS secret access keys set with 'aws configure set' are not redacted | 2026-12-10 |
| TSK-022 | Fix: Passwords passed to mongosh/mongodump -p, ldapsearch/ldapmodify -w and smbclient -U user%pass are not redacted | 2026-12-07 |
| TSK-021 | Fix: Passwords passed as openssl pass:, --passphrase, -storepass and archive -P arguments are not redacted | 2026-12-04 |
| TSK-012 | Fix: Bearer tokens containing + / = or ~ are only partly redacted | 2026-12-01 |
| TSK-018 | Fix: age encryption secret keys (AGE-SECRET-KEY-1...) are not redacted | 2026-11-28 |
| TSK-011 | Fix: Azure storage account keys after 'AccountKey=' are only partly redacted | 2026-11-25 |
| TSK-009 | Fix: IBAN bank account numbers are not redacted | 2026-11-22 |
| TSK-008 | Fix: International phone numbers written with spaces are not redacted | 2026-11-19 |
| TSK-007 | Fix: SendGrid API keys (SG.) are not redacted when they appear bare | 2026-11-16 |
