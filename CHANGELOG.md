## [4.1.21](https://github.com/jmlweb/hyntx/compare/v4.1.20...v4.1.21) (2026-12-31)

### Bug Fixes

- **sanitizer:** redact whole Atlassian API tokens (TSK-023) ([#136](https://github.com/jmlweb/hyntx/issues/136)) ([3bafd0f](https://github.com/jmlweb/hyntx/commit/3bafd0f9def82ab9f99fc9778bb1bc118d222fa5))

### Chores

- **backlog:** file and triage RPT-041 to RPT-043, triage RPT-040 ([#135](https://github.com/jmlweb/hyntx/issues/135)) ([ae655f6](https://github.com/jmlweb/hyntx/commit/ae655f6c3eb6baa3af14c654989be22bd490888d))
- **backlog:** file TSK-040 and RPT-040, log progress on TSK-003 ([306a967](https://github.com/jmlweb/hyntx/commit/306a967f39b7b6cb04df045831603e34deda1114))

## [4.1.20](https://github.com/jmlweb/hyntx/compare/v4.1.19...v4.1.20) (2026-12-28)

### Code Refactoring

- prepare for the stricter shared lint rules ([9fd5173](https://github.com/jmlweb/hyntx/commit/9fd5173c285a85a0fec9354ede1b8fc8afa6ca4b))

### Tests

- let Vitest choose its reporter ([4782a48](https://github.com/jmlweb/hyntx/commit/4782a484ccbad0e310c307398c2cc39487051833))

### Chores

- **deps:** upgrade @jmlweb/tsconfig-base to 3.0.0 ([12c0744](https://github.com/jmlweb/hyntx/commit/12c074499225743a6bb3b80bbb0f677cd83c56ec))
- **deps:** upgrade the shared jmlweb configs ([11ed26d](https://github.com/jmlweb/hyntx/commit/11ed26d94ca791adc503ac18dec9aef33794f89e))
- move to the recommended jmlweb tooling ([fbbf7e7](https://github.com/jmlweb/hyntx/commit/fbbf7e70bd534ec3998bf7d1a60eaa49765d27d7))
- restore lint rules lost in the Oxlint move ([fe026a7](https://github.com/jmlweb/hyntx/commit/fe026a7e56caa9728fd7b5385875e4ba732e539e))

## [4.1.19](https://github.com/jmlweb/hyntx/compare/v4.1.18...v4.1.19) (2026-12-28)

### Bug Fixes

- **engines:** sanitize failure notes and hide OLLAMA_HOST userinfo (TSK-020) ([#134](https://github.com/jmlweb/hyntx/issues/134)) ([5669a6d](https://github.com/jmlweb/hyntx/commit/5669a6d7c4604c4d93fa18ecba7d0e03de295577))

### Chores

- **backlog:** file and triage RPT-037 to RPT-039 ([#133](https://github.com/jmlweb/hyntx/issues/133)) ([f35eaa4](https://github.com/jmlweb/hyntx/commit/f35eaa47b9a82e18a8dfc344e42b77c299698dfe))

## [4.1.18](https://github.com/jmlweb/hyntx/compare/v4.1.17...v4.1.18) (2026-12-25)

### Bug Fixes

- **sanitizer:** redact Databricks and Square tokens (TSK-019) ([#132](https://github.com/jmlweb/hyntx/issues/132)) ([8a84cf5](https://github.com/jmlweb/hyntx/commit/8a84cf5c3ba5933bdea3aafc4e67a4b2fa122ab4))

### Chores

- **backlog:** file and triage RPT-034 to RPT-036 ([#131](https://github.com/jmlweb/hyntx/issues/131)) ([538d74d](https://github.com/jmlweb/hyntx/commit/538d74dbdadf037908c05475bfa81143b9d920a6))
- **deps:** upgrade development dependencies ([#130](https://github.com/jmlweb/hyntx/issues/130)) ([331fbb2](https://github.com/jmlweb/hyntx/commit/331fbb292925a64cc1aaa73c9111be799784ac52))

## [4.1.17](https://github.com/jmlweb/hyntx/compare/v4.1.16...v4.1.17) (2026-12-22)

### Bug Fixes

- **sanitizer:** redact Docker Hub and other GitLab tokens (TSK-017) ([#129](https://github.com/jmlweb/hyntx/issues/129)) ([e0d87e2](https://github.com/jmlweb/hyntx/commit/e0d87e239fc26c2c926b64d92e09a2823be9380d))

### Chores

- **backlog:** file and triage RPT-031 to RPT-033 (sanitizer gaps) ([#128](https://github.com/jmlweb/hyntx/issues/128)) ([96810ec](https://github.com/jmlweb/hyntx/commit/96810ec3f3d438d4593027495e379dcb0bc3bd61))

## [4.1.16](https://github.com/jmlweb/hyntx/compare/v4.1.15...v4.1.16) (2026-12-19)

### Bug Fixes

- **sanitizer:** redact bare Google OAuth access tokens (TSK-016) ([#127](https://github.com/jmlweb/hyntx/issues/127)) ([6ecb9fd](https://github.com/jmlweb/hyntx/commit/6ecb9fd702b741f2e19f9df7d944a3bb4bdc8d70))

## [4.1.15](https://github.com/jmlweb/hyntx/compare/v4.1.14...v4.1.15) (2026-12-16)

### Bug Fixes

- **sanitizer:** redact GOCSPX-, whsec_ and xapp- secrets (TSK-013) ([#126](https://github.com/jmlweb/hyntx/issues/126)) ([1acdb6c](https://github.com/jmlweb/hyntx/commit/1acdb6c1e0a9a71336a63c4ab9a51bf35f7fd9d8))

### Chores

- **backlog:** file and triage RPT-028 and RPT-029 ([#123](https://github.com/jmlweb/hyntx/issues/123)) ([ec03f37](https://github.com/jmlweb/hyntx/commit/ec03f3702cfc425c313bf514293cf16c3077b049))
- **backlog:** file and triage RPT-030 (unreadable daily history overwritten) ([#125](https://github.com/jmlweb/hyntx/issues/125)) ([8ab909a](https://github.com/jmlweb/hyntx/commit/8ab909a70f6a5ea149f424694b9c92b1766bf214))

## [4.1.14](https://github.com/jmlweb/hyntx/compare/v4.1.13...v4.1.14) (2026-12-13)

### Bug Fixes

- **sanitizer:** redact ssh-keygen passphrases passed with -N or -P (TSK-025) ([#124](https://github.com/jmlweb/hyntx/issues/124)) ([3c63009](https://github.com/jmlweb/hyntx/commit/3c63009a6d7d0bd60dab70447352b14c78054ae6))

## [4.1.13](https://github.com/jmlweb/hyntx/compare/v4.1.12...v4.1.13) (2026-12-10)

### Bug Fixes

- **sanitizer:** redact AWS secrets passed to aws configure set (TSK-024) ([#121](https://github.com/jmlweb/hyntx/issues/121)) ([2bf509b](https://github.com/jmlweb/hyntx/commit/2bf509bdd36980d90ead1454ed2409e6d5962d71))

### Chores

- **backlog:** file and triage RPT-024 to RPT-026 sanitizer redaction gaps ([#118](https://github.com/jmlweb/hyntx/issues/118)) ([49b9109](https://github.com/jmlweb/hyntx/commit/49b91094cec9371d4560a703c4e0e23b5e420b04))
- **backlog:** file and triage RPT-027 daily history merge gap ([#120](https://github.com/jmlweb/hyntx/issues/120)) ([24925bc](https://github.com/jmlweb/hyntx/commit/24925bca359ea459d4d0612ec3379bd7350dc6f6))
- **deps:** upgrade dependencies to latest compatible versions ([#122](https://github.com/jmlweb/hyntx/issues/122)) ([ad57c15](https://github.com/jmlweb/hyntx/commit/ad57c157ba1a011b7f60c2f286a8ba7ac16fed54))

## [4.1.12](https://github.com/jmlweb/hyntx/compare/v4.1.11...v4.1.12) (2026-12-07)

### Bug Fixes

- **sanitizer:** redact mongo -p, ldap -w and smbclient user%pass passwords (TSK-022) ([#119](https://github.com/jmlweb/hyntx/issues/119)) ([8801346](https://github.com/jmlweb/hyntx/commit/8801346d94ce5af7ae066dd53a5abeaca7aabdfb))

### Chores

- **backlog:** file and triage RPT-022 and RPT-023 sanitizer redaction gaps ([#116](https://github.com/jmlweb/hyntx/issues/116)) ([8da3dd0](https://github.com/jmlweb/hyntx/commit/8da3dd079bc8cfbb8340634a3f7033ced5c4c176))

## [4.1.11](https://github.com/jmlweb/hyntx/compare/v4.1.10...v4.1.11) (2026-12-04)

### Bug Fixes

- **sanitizer:** redact openssl, passphrase, keytool and archive passwords (TSK-021) ([#117](https://github.com/jmlweb/hyntx/issues/117)) ([441cbf9](https://github.com/jmlweb/hyntx/commit/441cbf9bdb02ef9d7fd1dc5c800cc1002702e3d4))

## [4.1.10](https://github.com/jmlweb/hyntx/compare/v4.1.9...v4.1.10) (2026-12-01)

### Bug Fixes

- **sanitizer:** redact full RFC 6750 Bearer tokens (TSK-012) ([#115](https://github.com/jmlweb/hyntx/issues/115)) ([722dab8](https://github.com/jmlweb/hyntx/commit/722dab8a91476801eba488acd5269f95fc55c8a7))

### Chores

- **backlog:** file and triage CLI password argument redaction gap (RPT-021) ([#114](https://github.com/jmlweb/hyntx/issues/114)) ([3437bdd](https://github.com/jmlweb/hyntx/commit/3437bdd61699c004b8e1032b09b3a59d9eb1c061))

## [4.1.9](https://github.com/jmlweb/hyntx/compare/v4.1.8...v4.1.9) (2026-11-28)

### Bug Fixes

- **sanitizer:** redact age encryption secret keys (TSK-018) ([#113](https://github.com/jmlweb/hyntx/issues/113)) ([937683a](https://github.com/jmlweb/hyntx/commit/937683a9a15a2d6afd32ecf813511ad6d738d2da))

### Chores

- **backlog:** file and triage age secret key and Databricks/Square token redaction gaps ([#109](https://github.com/jmlweb/hyntx/issues/109)) ([c3d1934](https://github.com/jmlweb/hyntx/commit/c3d19345e50b70ac88354fd0729b705c85881f06))
- **backlog:** file and triage engine failure note sanitization gap (RPT-020) ([#112](https://github.com/jmlweb/hyntx/issues/112)) ([72eeb79](https://github.com/jmlweb/hyntx/commit/72eeb79a22b89f64c17ec23e532338202fe41670))
- **deps:** upgrade dependencies to latest compatible versions ([#111](https://github.com/jmlweb/hyntx/issues/111)) ([7605302](https://github.com/jmlweb/hyntx/commit/7605302b66061609e42bb2f4c78348f418511ebc))

## [4.1.8](https://github.com/jmlweb/hyntx/compare/v4.1.7...v4.1.8) (2026-11-25)

### Bug Fixes

- **sanitizer:** redact whole Azure AccountKey and SAS sig values (TSK-011) ([#110](https://github.com/jmlweb/hyntx/issues/110)) ([8de7567](https://github.com/jmlweb/hyntx/commit/8de75675c063f77cc7ccbf1684b304a1a0f54ecf))

### Chores

- **backlog:** file and triage ya29 and dckr_pat/GitLab token redaction gaps ([#107](https://github.com/jmlweb/hyntx/issues/107)) ([70f8b71](https://github.com/jmlweb/hyntx/commit/70f8b7184f4e9e3c8a18ab99ecd16023b948c968))

## [4.1.7](https://github.com/jmlweb/hyntx/compare/v4.1.6...v4.1.7) (2026-11-22)

### Bug Fixes

- **sanitizer:** redact IBAN bank account numbers (TSK-009) ([#108](https://github.com/jmlweb/hyntx/issues/108)) ([e44ae25](https://github.com/jmlweb/hyntx/commit/e44ae256095d44274ad811a43027fef207a68e41))

## [4.1.6](https://github.com/jmlweb/hyntx/compare/v4.1.5...v4.1.6) (2026-11-19)

### Bug Fixes

- **sanitizer:** redact grouped international phone numbers (TSK-008) ([#106](https://github.com/jmlweb/hyntx/issues/106)) ([afb4428](https://github.com/jmlweb/hyntx/commit/afb44287c888740f968cdb9c1672064e170bf488))

### Chores

- **backlog:** file and triage project filter dot-name report ([#105](https://github.com/jmlweb/hyntx/issues/105)) ([ef663f3](https://github.com/jmlweb/hyntx/commit/ef663f3a575e8b3cea5fadf9a50c86d030ee0366))

## [4.1.5](https://github.com/jmlweb/hyntx/compare/v4.1.4...v4.1.5) (2026-11-16)

### Bug Fixes

- **sanitizer:** redact bare SendGrid API keys (TSK-007) ([#104](https://github.com/jmlweb/hyntx/issues/104)) ([e316a70](https://github.com/jmlweb/hyntx/commit/e316a70db8030e0c929b62341ca3cb3f41e082a6))

### Chores

- **backlog:** file and triage permission deny-rule overlap report ([#103](https://github.com/jmlweb/hyntx/issues/103)) ([606df32](https://github.com/jmlweb/hyntx/commit/606df32c0ce3c5a66348e969b5696e0b94aecfb5))

## [4.1.4](https://github.com/jmlweb/hyntx/compare/v4.1.3...v4.1.4) (2026-11-13)

### Bug Fixes

- **sanitizer:** redact short password flags for docker login, sshpass and redis-cli (TSK-005) ([#102](https://github.com/jmlweb/hyntx/issues/102)) ([8c6dff3](https://github.com/jmlweb/hyntx/commit/8c6dff3eb685d24cb34cceffdd1407f9e49fcd08))

### Chores

- **backlog:** file and triage bearer token and provider secret redaction reports ([#101](https://github.com/jmlweb/hyntx/issues/101)) ([421f13e](https://github.com/jmlweb/hyntx/commit/421f13ef3ce4b8e163e0d7574d72a9625de76c29))
- **deps:** upgrade dependencies to latest compatible versions ([#100](https://github.com/jmlweb/hyntx/issues/100)) ([86bb3d9](https://github.com/jmlweb/hyntx/commit/86bb3d902e98774e13c780df16c9165a9d43879b))
- **security:** ignore .backlog in GitGuardian scans ([060a20d](https://github.com/jmlweb/hyntx/commit/060a20d70cb1dd58021ddd475562022a5fece9dd)), closes [#98](https://github.com/jmlweb/hyntx/issues/98)

## [4.1.3](https://github.com/jmlweb/hyntx/compare/v4.1.2...v4.1.3) (2026-11-10)

### Bug Fixes

- **sanitizer:** redact Slack and Discord webhook URLs (TSK-004) ([#99](https://github.com/jmlweb/hyntx/issues/99)) ([3336bf1](https://github.com/jmlweb/hyntx/commit/3336bf1a4c9ba81f9598e08cdb80f1bc71b67ee2))

### Chores

- **backlog:** complete TSK-002 after verifying Prettier ignores .backlog ([#97](https://github.com/jmlweb/hyntx/issues/97)) ([abc014f](https://github.com/jmlweb/hyntx/commit/abc014f29c0e0df0685f2bc3d228d75179dbd301))
- **backlog:** file and triage Azure AccountKey partial redaction report ([#98](https://github.com/jmlweb/hyntx/issues/98)) ([7561c52](https://github.com/jmlweb/hyntx/commit/7561c52516421a8280b67ff696a32050a20bc3bc))
- **backlog:** file and triage IBAN redaction and --days overflow reports ([#96](https://github.com/jmlweb/hyntx/issues/96)) ([33704d0](https://github.com/jmlweb/hyntx/commit/33704d0173b05afbe1cc2a9bf9f9e8d272372aa0))

## [4.1.2](https://github.com/jmlweb/hyntx/compare/v4.1.1...v4.1.2) (2026-11-05)

### Bug Fixes

- **sanitizer:** redact Google API keys ending in '-' (TSK-001) ([#95](https://github.com/jmlweb/hyntx/issues/95)) ([d018907](https://github.com/jmlweb/hyntx/commit/d0189073a874faee7e4614bc9bd70bc81677b9cb)), closes [#91](https://github.com/jmlweb/hyntx/issues/91) [#92](https://github.com/jmlweb/hyntx/issues/92)

### Chores

- **backlog:** file and triage sanitizer redaction gaps ([#94](https://github.com/jmlweb/hyntx/issues/94)) ([842e0df](https://github.com/jmlweb/hyntx/commit/842e0df5b6b27cda22a28023992d891b5afa3053))

## [4.1.1](https://github.com/jmlweb/hyntx/compare/v4.1.0...v4.1.1) (2026-11-04)

### Bug Fixes

- **deps:** pin conventionalcommits preset to v9 for release notes ([b90ab11](https://github.com/jmlweb/hyntx/commit/b90ab113c39e0f9dcbdf908ddcc8ab06683bd894))
- **sanitizer:** redact Google API keys ending in '-' (TSK-001) ([#91](https://github.com/jmlweb/hyntx/issues/91)) ([fb49798](https://github.com/jmlweb/hyntx/commit/fb497989ee7f665936325e37296a0ea621d15acd))

### Reverts

- Revert "fix(sanitizer): redact Google API keys ending in '-' (TSK-001) ([#91](https://github.com/jmlweb/hyntx/issues/91))" ([#92](https://github.com/jmlweb/hyntx/issues/92)) ([9dace37](https://github.com/jmlweb/hyntx/commit/9dace376b8c0d8f91ecf02184ce0cb279eb64151))

### Chores

- **backlog:** file and triage three reports from 2026-10-30 grooming ([a134042](https://github.com/jmlweb/hyntx/commit/a13404255f8680e3e1cb873a426532cbf63876c1))
- **backlog:** file and triage three sanitizer reports from 2026-11-02 grooming ([b1f9e4f](https://github.com/jmlweb/hyntx/commit/b1f9e4f67558d4143888fb6683b7413ecbb9ddf4))
- **backlog:** initialize flowstate backlog ([d8672c4](https://github.com/jmlweb/hyntx/commit/d8672c4ab046817f3fb7f6a85f77dc52a9216b5b))
- **deps:** upgrade dependencies to latest compatible versions ([#88](https://github.com/jmlweb/hyntx/issues/88)) ([143921c](https://github.com/jmlweb/hyntx/commit/143921c91ac0c4abf8711f9ed2902fe0ca1a11be))
- **deps:** upgrade dependencies to latest stable versions ([f6616f0](https://github.com/jmlweb/hyntx/commit/f6616f041e48aeb4384137f57d5b65dda34c9177))
- **format:** exclude flowstate backlog from Prettier ([e53cffe](https://github.com/jmlweb/hyntx/commit/e53cffe348cf1741c4900fcd03bdf6cb17cce500))

## [4.1.0](https://github.com/jmlweb/hyntx/compare/v4.0.0...v4.1.0) (2026-10-15)

### Features

- **engines:** let engines label the cause of confirmed corrections ([104056a](https://github.com/jmlweb/hyntx/commit/104056a2da3b88119870dcf17d136f8ce916751b))
- **insights:** add CLAUDE.md section hint to claude-md-rule actions ([73c70ae](https://github.com/jmlweb/hyntx/commit/73c70ae19806ed7a14aa8a104e3d174e0ad5c722))
- **metrics:** add parallel-session overlap and response-time metrics ([a2a32b1](https://github.com/jmlweb/hyntx/commit/a2a32b12fe6a4015800f97eba76e0317cd334ec9))
- **metrics:** count trivial sessions separately in dataQuality ([e7b8888](https://github.com/jmlweb/hyntx/commit/e7b88880f0eedb0d1e66c8af9bb412aeb70c850a))
- **report:** add action checkboxes and copy-checked to the HTML report ([91bb5c1](https://github.com/jmlweb/hyntx/commit/91bb5c12eafe9ced80abcd64746e77f6c2aca487))
- **report:** mark insights made of counted facts as not-needed ([07215af](https://github.com/jmlweb/hyntx/commit/07215af7d1bd0b747da236954e96dc128aa6eaf1))
- **skill:** fixed first-reply template for the hyntx skill ([847153f](https://github.com/jmlweb/hyntx/commit/847153fb7ac26c6ec8c18c39741870e896ba3083))
- **tool-errors:** add file-changed and file-too-large error classes ([8cb29b3](https://github.com/jmlweb/hyntx/commit/8cb29b3a846d680430afa8ab9721bf1954cabf20))
- **utils:** write report and history files with mode 0600 ([ec66e81](https://github.com/jmlweb/hyntx/commit/ec66e815fa9ec057c47abcce528dd3325809e4b4))

### Bug Fixes

- **insights:** rate rework high only when the user returned and a tool failed ([9ca6c15](https://github.com/jmlweb/hyntx/commit/9ca6c15e93d0b50cc52a23149e09a37cfffd89a5))
- **report:** keep headless sessions out of episodes and count them ([0cf669e](https://github.com/jmlweb/hyntx/commit/0cf669e9cf4e1a255afe1546c1627c5c915f580b))

## [4.0.0](https://github.com/jmlweb/hyntx/compare/v3.1.1...v4.0.0) (2026-10-15)

### ⚠ BREAKING CHANGES

- CLI flags, output format and library API are replaced.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>

### Features

- add interpretation engines, HTML report and Claude Code plugin ([cf82401](https://github.com/jmlweb/hyntx/commit/cf8240125614159a7a7e789dcd1837d645108eb0))
- **engines:** let engines label the cause of confirmed corrections ([104056a](https://github.com/jmlweb/hyntx/commit/104056a2da3b88119870dcf17d136f8ce916751b))
- **insights:** add CLAUDE.md section hint to claude-md-rule actions ([73c70ae](https://github.com/jmlweb/hyntx/commit/73c70ae19806ed7a14aa8a104e3d174e0ad5c722))
- **metrics:** add parallel-session overlap and response-time metrics ([a2a32b1](https://github.com/jmlweb/hyntx/commit/a2a32b12fe6a4015800f97eba76e0317cd334ec9))
- **metrics:** count trivial sessions separately in dataQuality ([e7b8888](https://github.com/jmlweb/hyntx/commit/e7b88880f0eedb0d1e66c8af9bb412aeb70c850a))
- **report:** add action checkboxes and copy-checked to the HTML report ([91bb5c1](https://github.com/jmlweb/hyntx/commit/91bb5c12eafe9ced80abcd64746e77f6c2aca487))
- **report:** mark insights made of counted facts as not-needed ([07215af](https://github.com/jmlweb/hyntx/commit/07215af7d1bd0b747da236954e96dc128aa6eaf1))
- rewrite as session-outcome insights engine ([3edcc93](https://github.com/jmlweb/hyntx/commit/3edcc93375010e30dfc3dd80c82e53492eb02240))
- **skill:** fixed first-reply template for the hyntx skill ([847153f](https://github.com/jmlweb/hyntx/commit/847153fb7ac26c6ec8c18c39741870e896ba3083))
- **tool-errors:** add file-changed and file-too-large error classes ([8cb29b3](https://github.com/jmlweb/hyntx/commit/8cb29b3a846d680430afa8ab9721bf1954cabf20))
- **utils:** write report and history files with mode 0600 ([ec66e81](https://github.com/jmlweb/hyntx/commit/ec66e815fa9ec057c47abcce528dd3325809e4b4))

### Bug Fixes

- address v4 review findings on privacy, safety and insight accuracy ([3766e68](https://github.com/jmlweb/hyntx/commit/3766e6898a45b1cd23428086a0b799d43b9c9aed))
- **insights:** rate rework high only when the user returned and a tool failed ([9ca6c15](https://github.com/jmlweb/hyntx/commit/9ca6c15e93d0b50cc52a23149e09a37cfffd89a5))
- **report:** keep headless sessions out of episodes and count them ([0cf669e](https://github.com/jmlweb/hyntx/commit/0cf669e9cf4e1a255afe1546c1627c5c915f580b))

### Documentation

- record v4 status, limits and open verification gaps ([a175a37](https://github.com/jmlweb/hyntx/commit/a175a376b68ef7a0a779816e936b90b0c440f62a))

## [3.1.1](https://github.com/jmlweb/hyntx/compare/v3.1.0...v3.1.1) (2026-10-03)

### Bug Fixes

- **log-reader:** broaden confirmation detection beyond trailing question mark ([193d36b](https://github.com/jmlweb/hyntx/commit/193d36b256d6507325d15d6218a735c9bb5f7a9c))

## [3.1.0](https://github.com/jmlweb/hyntx/compare/v3.0.2...v3.1.0) (2026-07-13)

### Features

- add benchmark calibration, semantic validation, and improved prompts ([ecb084c](https://github.com/jmlweb/hyntx/commit/ecb084c17250934aadceb1627d4239aada1fd4b4))
- analysis-improvements ([b77a600](https://github.com/jmlweb/hyntx/commit/b77a6002499702a8ab45a8b75c7f897910454a1c))
- **log-reader:** detect and filter confirmation messages via parentUuid ([648f61f](https://github.com/jmlweb/hyntx/commit/648f61f8c687c7421bb2212798a9540f2fd8e524))
- **ollama:** set gemma4:e4b as default model and promote small strategy to full schema ([d10ed17](https://github.com/jmlweb/hyntx/commit/d10ed1715675b1eba86172d7d08c6a8869c3cafc))

### Bug Fixes

- **analyzer:** sum pattern frequencies across batches instead of averaging ([a782ac7](https://github.com/jmlweb/hyntx/commit/a782ac7404a25b9eb71742bc4474dddd74200c41))
- resolve lint errors in semantic-validator and ollama provider ([08ca069](https://github.com/jmlweb/hyntx/commit/08ca0695c6c8afc1d07171760c11223a5bbeebaa))
- **security:** remove ajv override that broke ESLint (ajv v6/v8 incompatibility) ([d3839c4](https://github.com/jmlweb/hyntx/commit/d3839c4678d6b580b518aa6c6e2e96a8a3635e83))
- **security:** update semantic-release and add dependency overrides ([1396743](https://github.com/jmlweb/hyntx/commit/139674389b3de3342dee6fe1927eb8dfd7be21c3))
- test ([59a70d3](https://github.com/jmlweb/hyntx/commit/59a70d315b6d5cfd0189e898cfcec5a7c6066252))
- update dependency overrides to resolve security vulnerabilities ([4d10e0b](https://github.com/jmlweb/hyntx/commit/4d10e0bafcc29895c1398bce40622ef030f36269))
- update ollama tests for temperature retry behavior ([13ac8f2](https://github.com/jmlweb/hyntx/commit/13ac8f27f541efb6e94a8c1bac96b729be31e576))
- **validator:** resolve eslint and typescript errors in semantic-validator ([df13a1b](https://github.com/jmlweb/hyntx/commit/df13a1bc5d142f877bd725ee8f2923f8eb23db24))
- **validator:** use guard clause for metadata instead of type assertion ([b10f1ab](https://github.com/jmlweb/hyntx/commit/b10f1abcc0c74525fe26f959b9a605235d27a20f))

### Documentation

- add heuristics analysis report ([756ca5d](https://github.com/jmlweb/hyntx/commit/756ca5d769438e8d3a9e494fd7b96086c87a5253))

## [3.0.2](https://github.com/jmlweb/hyntx/compare/v3.0.1...v3.0.2) (2026-03-22)

### Bug Fixes

- **security:** remove ajv override that broke ESLint (ajv v6/v8 incompatibility) ([88aac5c](https://github.com/jmlweb/hyntx/commit/88aac5cce1820ec62c1c1ec0f90c45e3b4004767))
- update dependency overrides to resolve security vulnerabilities ([685befa](https://github.com/jmlweb/hyntx/commit/685befaffa058c5e6b45fd57432c73b0664aad29))

### Documentation

- add quality assessment report ([722de83](https://github.com/jmlweb/hyntx/commit/722de83b18ee4f332d79c02fe69b7cf03960038d))

## [3.0.1](https://github.com/jmlweb/hyntx/compare/v3.0.0...v3.0.1) (2026-01-27)

### Bug Fixes

- correct start script to use cli.js instead of index.js ([011670e](https://github.com/jmlweb/hyntx/commit/011670e4776a0c6327d3218a1f37ba49e7a563fa))

### Documentation

- update project status from NOT READY to BETA ([f6a6d8f](https://github.com/jmlweb/hyntx/commit/f6a6d8fa52fd2a76a17a085eee17339b17e00201))

## [3.0.0](https://github.com/jmlweb/hyntx/compare/v2.7.1...v3.0.0) (2026-01-27)

### ⚠ BREAKING CHANGES

- Default HYNTX_OLLAMA_MODEL changed from llama3.2 to gemma3:4b

### Features

- change default Ollama model to gemma3:4b ([0e03ad7](https://github.com/jmlweb/hyntx/commit/0e03ad7eb8d93e4a864cf4a3c403ec0168aa1820))

### Bug Fixes

- update remaining tests for gemma3:4b default ([4dbbae6](https://github.com/jmlweb/hyntx/commit/4dbbae621b5c9d96a74447a453ce7ee682cb7903))
- update setup test mocks to use gemma3:4b ([5a8cd18](https://github.com/jmlweb/hyntx/commit/5a8cd18f0271c7ea54f1e336c163c4d7642b2c6d))

## [2.7.1](https://github.com/jmlweb/hyntx/compare/v2.7.0...v2.7.1) (2026-01-27)

### Bug Fixes

- validate responses and fix totalPrompts count ([#63](https://github.com/jmlweb/hyntx/issues/63)) ([8fa5e0e](https://github.com/jmlweb/hyntx/commit/8fa5e0ec348841208f8ccd70a851fa18d9413480))

### Documentation

- **mcp:** fix Claude Code MCP configuration paths ([4c17842](https://github.com/jmlweb/hyntx/commit/4c17842ff616c997851637eb26b17363bbc787e4))

## [2.7.0](https://github.com/jmlweb/hyntx/compare/v2.6.0...v2.7.0) (2025-12-28)

### Features

- **docs:** add batch vs individual analysis mode comparison script and documentation ([2cf5436](https://github.com/jmlweb/hyntx/commit/2cf5436b95766200a7603e9244e6b26965f2d2e4)), closes [#60](https://github.com/jmlweb/hyntx/issues/60)

## [2.6.0](https://github.com/jmlweb/hyntx/compare/v2.5.4...v2.6.0) (2025-12-28)

### Features

- **analytics:** add data science enhancements with unit tests ([9b92ad5](https://github.com/jmlweb/hyntx/commit/9b92ad5c4cca0b9839a2714baf0f3e19dd11dd8e))

### Bug Fixes

- **test:** fix Ollama provider tests for individual schema mode ([ee9f67e](https://github.com/jmlweb/hyntx/commit/ee9f67efbf2edd36d20965fff13877357bc689e8))

### Documentation

- fix broken links and add language specifiers to code blocks ([4aa1c47](https://github.com/jmlweb/hyntx/commit/4aa1c47a5ca0cdd7e15c0135dfc0e35299f26a6a))

## [2.5.4](https://github.com/jmlweb/hyntx/compare/v2.5.3...v2.5.4) (2025-12-27)

### Bug Fixes

- **package:** add repository field for provenance verification ([557dec8](https://github.com/jmlweb/hyntx/commit/557dec8d64dccca02e8154553e7d58102b6e4e33))

## [2.5.3](https://github.com/jmlweb/hyntx/compare/v2.5.2...v2.5.3) (2025-12-27)

### Bug Fixes

- **release:** use exec plugin for npm publish with provenance ([ff2cc0e](https://github.com/jmlweb/hyntx/commit/ff2cc0ec2e9567218b9f9e3a5c0dc1717fbc9e36))

## [2.5.2](https://github.com/jmlweb/hyntx/compare/v2.5.1...v2.5.2) (2025-12-27)

### Bug Fixes

- **ci:** configure .npmrc before semantic-release ([411384a](https://github.com/jmlweb/hyntx/commit/411384a3299d940d577a1f1c8941e77107581620))

## [2.5.1](https://github.com/jmlweb/hyntx/compare/v2.5.0...v2.5.1) (2025-12-27)

### Bug Fixes

- **ci:** restore NPM_TOKEN for authentication with trusted publishing ([4c03890](https://github.com/jmlweb/hyntx/commit/4c03890f80864756dd785296c27acf64ed2036b3))

## [2.5.0](https://github.com/jmlweb/hyntx/compare/v2.4.0...v2.5.0) (2025-12-27)

### Features

- add NPM_TOKEN to release workflow ([c19e470](https://github.com/jmlweb/hyntx/commit/c19e4702eb1b1f800c5709ca1cbe306dbf185783))
- **analysis:** add configurable analysis mode with batch/individual options ([3548c24](https://github.com/jmlweb/hyntx/commit/3548c240b11d0935805c3e10010ab93c230092a3)), closes [#59](https://github.com/jmlweb/hyntx/issues/59)
- **cli:** add configurable analysis mode flag ([21e2033](https://github.com/jmlweb/hyntx/commit/21e2033c568e61414f78cc2d3bdceacc01cf1d6a)), closes [#59](https://github.com/jmlweb/hyntx/issues/59)
- don't trunctate examples ([69ff5ca](https://github.com/jmlweb/hyntx/commit/69ff5ca5e33a1f8bb6ab460e328587b7adef13de))
- **setup:** add smart model detection based on hardware and available models ([43a7083](https://github.com/jmlweb/hyntx/commit/43a70835906b77e0e3fa7d8ab1d1b4a7686a304d)), closes [#61](https://github.com/jmlweb/hyntx/issues/61)
- use npm trusted publishing with provenance ([b98f31e](https://github.com/jmlweb/hyntx/commit/b98f31ebdaf015da693123aa1ea70cca5e621568))

### Bug Fixes

- **ci:** configure npm authentication with granular token and provenance ([ee0f18c](https://github.com/jmlweb/hyntx/commit/ee0f18c55be45b937e886b459e352634333cfef6))
- **ci:** remove NPM_TOKEN for OIDC authentication ([dd92cc7](https://github.com/jmlweb/hyntx/commit/dd92cc796f4d9b1e819af63569d18d3a6e4dab45))
- **ci:** use NPM_TOKEN env var for semantic-release ([4f5a632](https://github.com/jmlweb/hyntx/commit/4f5a632f52ec009c83b99203f1d9515e2276e722))
- **ci:** use NPM_TOKEN for npm authentication ([e109ae6](https://github.com/jmlweb/hyntx/commit/e109ae60b293dc8a9248fd8f38296fb68399c845))
- **config:** ignore [skip ci] commits in commitlint ([901adc0](https://github.com/jmlweb/hyntx/commit/901adc0024c21eb3921590f83dcb1af5552dbcba))
- **core:** ensure all patterns have examples for consistent formatting ([a52ac9e](https://github.com/jmlweb/hyntx/commit/a52ac9e983beff27d3c0ff4dcbedf0c2fe1c060c))
- **release:** configure npm plugin with provenance support ([3d855d8](https://github.com/jmlweb/hyntx/commit/3d855d887326ad75861ce15f7924250b61c0b07c))

### Documentation

- add model requirements and validation tooling ([ef557ac](https://github.com/jmlweb/hyntx/commit/ef557ace43fdc978fb21068fc71078613c16dd67))
- enhance analysis mode and model documentation ([5809f2b](https://github.com/jmlweb/hyntx/commit/5809f2b6b1c1e6291b4424484627609b15d2cd24))

## [2.5.0](https://github.com/jmlweb/hyntx/compare/v2.4.0...v2.5.0) (2025-12-27)

### Features

- add NPM_TOKEN to release workflow ([c19e470](https://github.com/jmlweb/hyntx/commit/c19e4702eb1b1f800c5709ca1cbe306dbf185783))
- **analysis:** add configurable analysis mode with batch/individual options ([3548c24](https://github.com/jmlweb/hyntx/commit/3548c240b11d0935805c3e10010ab93c230092a3)), closes [#59](https://github.com/jmlweb/hyntx/issues/59)
- **cli:** add configurable analysis mode flag ([21e2033](https://github.com/jmlweb/hyntx/commit/21e2033c568e61414f78cc2d3bdceacc01cf1d6a)), closes [#59](https://github.com/jmlweb/hyntx/issues/59)
- don't trunctate examples ([69ff5ca](https://github.com/jmlweb/hyntx/commit/69ff5ca5e33a1f8bb6ab460e328587b7adef13de))
- **setup:** add smart model detection based on hardware and available models ([43a7083](https://github.com/jmlweb/hyntx/commit/43a70835906b77e0e3fa7d8ab1d1b4a7686a304d)), closes [#61](https://github.com/jmlweb/hyntx/issues/61)

### Bug Fixes

- **ci:** configure npm authentication with granular token and provenance ([ee0f18c](https://github.com/jmlweb/hyntx/commit/ee0f18c55be45b937e886b459e352634333cfef6))
- **ci:** remove NPM_TOKEN for OIDC authentication ([dd92cc7](https://github.com/jmlweb/hyntx/commit/dd92cc796f4d9b1e819af63569d18d3a6e4dab45))
- **ci:** use NPM_TOKEN env var for semantic-release ([4f5a632](https://github.com/jmlweb/hyntx/commit/4f5a632f52ec009c83b99203f1d9515e2276e722))
- **ci:** use NPM_TOKEN for npm authentication ([e109ae6](https://github.com/jmlweb/hyntx/commit/e109ae60b293dc8a9248fd8f38296fb68399c845))
- **config:** ignore [skip ci] commits in commitlint ([901adc0](https://github.com/jmlweb/hyntx/commit/901adc0024c21eb3921590f83dcb1af5552dbcba))
- **core:** ensure all patterns have examples for consistent formatting ([a52ac9e](https://github.com/jmlweb/hyntx/commit/a52ac9e983beff27d3c0ff4dcbedf0c2fe1c060c))
- **release:** configure npm plugin with provenance support ([3d855d8](https://github.com/jmlweb/hyntx/commit/3d855d887326ad75861ce15f7924250b61c0b07c))

### Documentation

- add model requirements and validation tooling ([ef557ac](https://github.com/jmlweb/hyntx/commit/ef557ace43fdc978fb21068fc71078613c16dd67))
- enhance analysis mode and model documentation ([5809f2b](https://github.com/jmlweb/hyntx/commit/5809f2b6b1c1e6291b4424484627609b15d2cd24))

## [2.5.0](https://github.com/jmlweb/hyntx/compare/v2.4.0...v2.5.0) (2025-12-27)

### Features

- add NPM_TOKEN to release workflow ([c19e470](https://github.com/jmlweb/hyntx/commit/c19e4702eb1b1f800c5709ca1cbe306dbf185783))
- **analysis:** add configurable analysis mode with batch/individual options ([3548c24](https://github.com/jmlweb/hyntx/commit/3548c240b11d0935805c3e10010ab93c230092a3)), closes [#59](https://github.com/jmlweb/hyntx/issues/59)
- **cli:** add configurable analysis mode flag ([21e2033](https://github.com/jmlweb/hyntx/commit/21e2033c568e61414f78cc2d3bdceacc01cf1d6a)), closes [#59](https://github.com/jmlweb/hyntx/issues/59)
- don't trunctate examples ([69ff5ca](https://github.com/jmlweb/hyntx/commit/69ff5ca5e33a1f8bb6ab460e328587b7adef13de))
- **setup:** add smart model detection based on hardware and available models ([43a7083](https://github.com/jmlweb/hyntx/commit/43a70835906b77e0e3fa7d8ab1d1b4a7686a304d)), closes [#61](https://github.com/jmlweb/hyntx/issues/61)

### Bug Fixes

- **ci:** remove NPM_TOKEN for OIDC authentication ([dd92cc7](https://github.com/jmlweb/hyntx/commit/dd92cc796f4d9b1e819af63569d18d3a6e4dab45))
- **ci:** use NPM_TOKEN env var for semantic-release ([4f5a632](https://github.com/jmlweb/hyntx/commit/4f5a632f52ec009c83b99203f1d9515e2276e722))
- **ci:** use NPM_TOKEN for npm authentication ([e109ae6](https://github.com/jmlweb/hyntx/commit/e109ae60b293dc8a9248fd8f38296fb68399c845))
- **config:** ignore [skip ci] commits in commitlint ([901adc0](https://github.com/jmlweb/hyntx/commit/901adc0024c21eb3921590f83dcb1af5552dbcba))
- **core:** ensure all patterns have examples for consistent formatting ([a52ac9e](https://github.com/jmlweb/hyntx/commit/a52ac9e983beff27d3c0ff4dcbedf0c2fe1c060c))
- **release:** configure npm plugin with provenance support ([3d855d8](https://github.com/jmlweb/hyntx/commit/3d855d887326ad75861ce15f7924250b61c0b07c))

### Documentation

- add model requirements and validation tooling ([ef557ac](https://github.com/jmlweb/hyntx/commit/ef557ace43fdc978fb21068fc71078613c16dd67))
- enhance analysis mode and model documentation ([5809f2b](https://github.com/jmlweb/hyntx/commit/5809f2b6b1c1e6291b4424484627609b15d2cd24))

## [2.5.0](https://github.com/jmlweb/hyntx/compare/v2.4.0...v2.5.0) (2025-12-27)

### Features

- add NPM_TOKEN to release workflow ([c19e470](https://github.com/jmlweb/hyntx/commit/c19e4702eb1b1f800c5709ca1cbe306dbf185783))
- **analysis:** add configurable analysis mode with batch/individual options ([3548c24](https://github.com/jmlweb/hyntx/commit/3548c240b11d0935805c3e10010ab93c230092a3)), closes [#59](https://github.com/jmlweb/hyntx/issues/59)
- **cli:** add configurable analysis mode flag ([21e2033](https://github.com/jmlweb/hyntx/commit/21e2033c568e61414f78cc2d3bdceacc01cf1d6a)), closes [#59](https://github.com/jmlweb/hyntx/issues/59)
- don't trunctate examples ([69ff5ca](https://github.com/jmlweb/hyntx/commit/69ff5ca5e33a1f8bb6ab460e328587b7adef13de))
- **setup:** add smart model detection based on hardware and available models ([43a7083](https://github.com/jmlweb/hyntx/commit/43a70835906b77e0e3fa7d8ab1d1b4a7686a304d)), closes [#61](https://github.com/jmlweb/hyntx/issues/61)

### Bug Fixes

- **ci:** remove NPM_TOKEN for OIDC authentication ([dd92cc7](https://github.com/jmlweb/hyntx/commit/dd92cc796f4d9b1e819af63569d18d3a6e4dab45))
- **ci:** use NPM_TOKEN env var for semantic-release ([4f5a632](https://github.com/jmlweb/hyntx/commit/4f5a632f52ec009c83b99203f1d9515e2276e722))
- **ci:** use NPM_TOKEN for npm authentication ([e109ae6](https://github.com/jmlweb/hyntx/commit/e109ae60b293dc8a9248fd8f38296fb68399c845))
- **config:** ignore [skip ci] commits in commitlint ([901adc0](https://github.com/jmlweb/hyntx/commit/901adc0024c21eb3921590f83dcb1af5552dbcba))
- **core:** ensure all patterns have examples for consistent formatting ([a52ac9e](https://github.com/jmlweb/hyntx/commit/a52ac9e983beff27d3c0ff4dcbedf0c2fe1c060c))
- **release:** configure npm plugin with provenance support ([3d855d8](https://github.com/jmlweb/hyntx/commit/3d855d887326ad75861ce15f7924250b61c0b07c))

### Documentation

- add model requirements and validation tooling ([ef557ac](https://github.com/jmlweb/hyntx/commit/ef557ace43fdc978fb21068fc71078613c16dd67))
- enhance analysis mode and model documentation ([5809f2b](https://github.com/jmlweb/hyntx/commit/5809f2b6b1c1e6291b4424484627609b15d2cd24))

## [2.5.0](https://github.com/jmlweb/hyntx/compare/v2.4.0...v2.5.0) (2025-12-27)

### Features

- add NPM_TOKEN to release workflow ([c19e470](https://github.com/jmlweb/hyntx/commit/c19e4702eb1b1f800c5709ca1cbe306dbf185783))
- **analysis:** add configurable analysis mode with batch/individual options ([3548c24](https://github.com/jmlweb/hyntx/commit/3548c240b11d0935805c3e10010ab93c230092a3)), closes [#59](https://github.com/jmlweb/hyntx/issues/59)
- **cli:** add configurable analysis mode flag ([21e2033](https://github.com/jmlweb/hyntx/commit/21e2033c568e61414f78cc2d3bdceacc01cf1d6a)), closes [#59](https://github.com/jmlweb/hyntx/issues/59)
- don't trunctate examples ([69ff5ca](https://github.com/jmlweb/hyntx/commit/69ff5ca5e33a1f8bb6ab460e328587b7adef13de))
- **setup:** add smart model detection based on hardware and available models ([43a7083](https://github.com/jmlweb/hyntx/commit/43a70835906b77e0e3fa7d8ab1d1b4a7686a304d)), closes [#61](https://github.com/jmlweb/hyntx/issues/61)

### Bug Fixes

- **ci:** remove NPM_TOKEN for OIDC authentication ([dd92cc7](https://github.com/jmlweb/hyntx/commit/dd92cc796f4d9b1e819af63569d18d3a6e4dab45))
- **ci:** use NPM_TOKEN env var for semantic-release ([4f5a632](https://github.com/jmlweb/hyntx/commit/4f5a632f52ec009c83b99203f1d9515e2276e722))
- **ci:** use NPM_TOKEN for npm authentication ([e109ae6](https://github.com/jmlweb/hyntx/commit/e109ae60b293dc8a9248fd8f38296fb68399c845))
- **config:** ignore [skip ci] commits in commitlint ([901adc0](https://github.com/jmlweb/hyntx/commit/901adc0024c21eb3921590f83dcb1af5552dbcba))
- **core:** ensure all patterns have examples for consistent formatting ([a52ac9e](https://github.com/jmlweb/hyntx/commit/a52ac9e983beff27d3c0ff4dcbedf0c2fe1c060c))
- **release:** configure npm plugin with provenance support ([3d855d8](https://github.com/jmlweb/hyntx/commit/3d855d887326ad75861ce15f7924250b61c0b07c))

### Documentation

- add model requirements and validation tooling ([ef557ac](https://github.com/jmlweb/hyntx/commit/ef557ace43fdc978fb21068fc71078613c16dd67))
- enhance analysis mode and model documentation ([5809f2b](https://github.com/jmlweb/hyntx/commit/5809f2b6b1c1e6291b4424484627609b15d2cd24))

## [2.4.0](https://github.com/jmlweb/hyntx/compare/v2.3.0...v2.4.0) (2025-12-26)

### Features

- improve results ([443e978](https://github.com/jmlweb/hyntx/commit/443e97885d3c2228b35721819fd6e5aa6266626e))

### Bug Fixes

- detect existing config in shell file to prevent repeated setup ([e69902e](https://github.com/jmlweb/hyntx/commit/e69902e5a58e566306991b0262e4951a012181fb))
- update test expectations to match updated taxonomy and system prompts ([9903c4f](https://github.com/jmlweb/hyntx/commit/9903c4f09888289f40bb8ce9085a15a7c4ce96f1))

## [2.3.0](https://github.com/jmlweb/hyntx/compare/v2.2.1...v2.3.0) (2025-12-26)

### Features

- **cli:** integrate incremental results cache ([252d16b](https://github.com/jmlweb/hyntx/commit/252d16b4312e83a24264360b6cd442b189894b78))

## [2.2.1](https://github.com/jmlweb/hyntx/compare/v2.2.0...v2.2.1) (2025-12-26)

### Bug Fixes

- **ci:** add NPM_TOKEN to release workflow ([13ba589](https://github.com/jmlweb/hyntx/commit/13ba589a7b151cf62760fe73a0538bce8359575c))
- **package:** remove leading ./ from bin path ([bafccbd](https://github.com/jmlweb/hyntx/commit/bafccbd2ba7e3dfe85979d986509845cc1dcde52))

## [2.2.0](https://github.com/jmlweb/hyntx/compare/v2.1.0...v2.2.0) (2025-12-26)

### Features

- **core:** integrate incremental results cache in analyzer ([964d3d0](https://github.com/jmlweb/hyntx/commit/964d3d04dd8c43b64517610d98bd5a80b3ffd42a))

## [2.1.0](https://github.com/jmlweb/hyntx/compare/v2.0.1...v2.1.0) (2025-12-26)

### Features

- **core:** add incremental results storage module ([19728b4](https://github.com/jmlweb/hyntx/commit/19728b4c6650db8affce70b92733dccf45ca6b15)), closes [#49](https://github.com/jmlweb/hyntx/issues/49)
- **core:** add incremental results storage paths and design doc ([666a8af](https://github.com/jmlweb/hyntx/commit/666a8af95c45df266adac5f2e7be8e4dbaa1b7ec))
- **types:** add PromptResult and PromptResultMetadata types ([a672f4d](https://github.com/jmlweb/hyntx/commit/a672f4d66f90a826034ce2d70ea36d871a01d45c)), closes [#48](https://github.com/jmlweb/hyntx/issues/48)

## [2.0.1](https://github.com/jmlweb/hyntx/compare/v2.0.0...v2.0.1) (2025-12-26)

### Bug Fixes

- **core:** extract real examples from prompts instead of placeholders ([e2c41ee](https://github.com/jmlweb/hyntx/commit/e2c41ee1ef0854b98ac3e610df67b9f25e5e8444)), closes [#46](https://github.com/jmlweb/hyntx/issues/46)
- **core:** normalize overallScore from 0-100 to 0-10 scale ([be3041e](https://github.com/jmlweb/hyntx/commit/be3041ea8b98e4feb98ceeea7b9de173ac04e290)), closes [#45](https://github.com/jmlweb/hyntx/issues/45)

## [2.0.0](https://github.com/jmlweb/hyntx/compare/v1.5.0...v2.0.0) (2025-12-26)

### ⚠ BREAKING CHANGES

- All task/idea management now via GitHub Issues.
  Local file-based workflow no longer supported.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>

### Features

- Add commitlint ignore for specific refactors ([f7e7524](https://github.com/jmlweb/hyntx/commit/f7e7524c920f799eb224e15f95063571f301ffa2))
- **api:** create public ESM library API with zero CLI dependencies ([c498506](https://github.com/jmlweb/hyntx/commit/c498506667cc7be84e218c230c2a8c0d4c32ac4f)), closes [#38](https://github.com/jmlweb/hyntx/issues/38)
- **cache:** implement disk-based cache for analysis results ([f745cc6](https://github.com/jmlweb/hyntx/commit/f745cc65ba9f72623bc963b351d8886c68ab3681))
- **cli:** add --list-rules flag to display available analysis patterns ([ea40f6c](https://github.com/jmlweb/hyntx/commit/ea40f6cceac2f233d397b52050b5207506bc30b2))
- commitlint github actions ([0f2c81c](https://github.com/jmlweb/hyntx/commit/0f2c81c864bb10fe91079a6c5b9f8bd25bb15b7f))
- **config:** implement configurable analysis rules in .hyntxrc.json ([5163a79](https://github.com/jmlweb/hyntx/commit/5163a7958e67d90e3cc15b82d61e5d87c7233a75)), closes [#40](https://github.com/jmlweb/hyntx/issues/40)
- **mcp:** add three MCP tools for prompt analysis ([7af056b](https://github.com/jmlweb/hyntx/commit/7af056b6123b48c17bcd93f6142d7f63b67890bb))
- **mcp:** implement MCP server core with stdio transport ([6c9d720](https://github.com/jmlweb/hyntx/commit/6c9d72073fd89ac78bbbdb1ac664994ca1406ac4)), closes [#42](https://github.com/jmlweb/hyntx/issues/42)
- **ollama:** implement adaptive micro-batching for small models ([01b3e7c](https://github.com/jmlweb/hyntx/commit/01b3e7cfcea384d2d867294d58b7003066594450))
- **ollama:** implement progressive schema for small models ([bb7e5c2](https://github.com/jmlweb/hyntx/commit/bb7e5c26327e355cd08121329ea0fe40914771eb))
- **ollama:** improve compatibility with small local models ([368f927](https://github.com/jmlweb/hyntx/commit/368f92751b8c076b5b9e7ca00751190ba38c0547))

### Bug Fixes

- **ci:** add commitlint ignore for legacy commit ([d83d9ab](https://github.com/jmlweb/hyntx/commit/d83d9abff692712d6c1ff17c12e9764a8562020c))
- **tests:** correct e2e test imports and assertions ([901d463](https://github.com/jmlweb/hyntx/commit/901d463743e86e703025395660bde6599cefb39a))

### Documentation

- **mcp:** add comprehensive MCP integration documentation ([7f73108](https://github.com/jmlweb/hyntx/commit/7f731081ca69313a41284a3dfd615be25a07c29a)), closes [#44](https://github.com/jmlweb/hyntx/issues/44)
- **roadmap:** replace epic with subtasks in roadmap ([de80a0a](https://github.com/jmlweb/hyntx/commit/de80a0a804cfab8c47043689e933e7753f50e8f1))
- update documentation for watch mode and history features ([a7b098b](https://github.com/jmlweb/hyntx/commit/a7b098b92e9405fdba2297db18a047d4c1c14e0d))

### Code Refactoring

- Ensure backlog and ideas directories persist ([e0e4e8b](https://github.com/jmlweb/hyntx/commit/e0e4e8b9afdd531c8e4435d3626233ea136cfe12))

### Chores

- migrate task/idea management to GitHub Issues ([8972061](https://github.com/jmlweb/hyntx/commit/89720612610d62a58a520dc2edee8d477c5c2520))

## [1.5.0](https://github.com/jmlweb/hyntx/compare/v1.4.0...v1.5.0) (2025-12-25)

### Features

- **cli:** integrate watch mode for real-time prompt analysis ([19c7e2b](https://github.com/jmlweb/hyntx/commit/19c7e2b91892ca60f3ea312e56148f25776157aa))

## [1.4.0](https://github.com/jmlweb/hyntx/compare/v1.3.0...v1.4.0) (2025-12-25)

### Features

- **watcher:** implement watch mode file watcher for real-time prompt analysis ([3835d64](https://github.com/jmlweb/hyntx/commit/3835d64a3be8a47d844c4b135c7b9e668ab0ec3c))

## [1.3.0](https://github.com/jmlweb/hyntx/compare/v1.2.0...v1.3.0) (2025-12-25)

### Features

- **IDEA-015:** add watch mode for real-time prompt analysis ([aec2bc7](https://github.com/jmlweb/hyntx/commit/aec2bc739d5ede735a57e80e5bc39f2fcbad2839))

## [1.2.0](https://github.com/jmlweb/hyntx/compare/v1.1.0...v1.2.0) (2025-12-25)

### Features

- **cli:** add advanced filtering and output options ([e3623cd](https://github.com/jmlweb/hyntx/commit/e3623cd2cf7674268ce03082dd9c1b08d7848e06))
- **history:** implement analysis history and comparison features ([9488ca8](https://github.com/jmlweb/hyntx/commit/9488ca8db888c2b2614ffc05364fb2351d466ec2))
- **ideas:** add completed status and directory for implemented ideas ([ac41e81](https://github.com/jmlweb/hyntx/commit/ac41e811bc70216d11f38d0777ec2295c0639b88))

### Bug Fixes

- **error-handling:** complete error handling review and improvements ([42fa9df](https://github.com/jmlweb/hyntx/commit/42fa9df2e819fcd318a68818667c210ddbffd648))
- **lint:** resolve ESLint errors across source files ([8a78e6b](https://github.com/jmlweb/hyntx/commit/8a78e6b66923e2f4199ddb878f3985a5b0713a80))
- **security:** update vitest to resolve esbuild vulnerability ([9187039](https://github.com/jmlweb/hyntx/commit/9187039d0612edff156754bac9eb639a454da1b8))
- **test:** mock process.env.SHELL in shell-config tests ([247601e](https://github.com/jmlweb/hyntx/commit/247601eb4ea7a8aad32a21cfe18bb3942003ae3a))
- **test:** resolve E2E test failures in CLI tests ([23cbcc2](https://github.com/jmlweb/hyntx/commit/23cbcc2fa445d6a1844d5cba8922e2a1abb26767))
- tests ([b6abb0f](https://github.com/jmlweb/hyntx/commit/b6abb0fca02419a41fb4868b9315eafaf8474316))
- **tests:** resolve TypeScript errors in integration tests ([7c56cc5](https://github.com/jmlweb/hyntx/commit/7c56cc5494700826915c9d8aa9ead681b27f6d5f))

### Performance

- **log-reader:** parallelize file reading with concurrency limit ([859bd38](https://github.com/jmlweb/hyntx/commit/859bd38ca58ec1b730913533425c081e083a3f4d))

### Code Refactoring

- **core:** improve type safety in log reader ([f3a2c77](https://github.com/jmlweb/hyntx/commit/f3a2c77c1c41189a95106cc0bdd8f74628506823))
- **docs:** reorganize project documentation and implement new test structure ([fd29988](https://github.com/jmlweb/hyntx/commit/fd29988f3453ab5aec01cd4bfd3116b353750b95))
- **scripts:** reorganize test scripts and update documentation ([5560b96](https://github.com/jmlweb/hyntx/commit/5560b965ddeb12834d3074e378b4d99144451671))
- **shell-config:** simplify edge case handling with marker validation ([434aa18](https://github.com/jmlweb/hyntx/commit/434aa186be8b06f5028ef523afe3b62b145b22cf))

## [1.1.0](https://github.com/jmlweb/hyntx/compare/v1.0.0...v1.1.0) (2025-12-24)

### Features

- **cli:** add --check-config flag for configuration health checks ([88aeaef](https://github.com/jmlweb/hyntx/commit/88aeaef70bf098cf40bad2c9978ce6cf38e5898c))
- **cli:** add JSON output format with compact mode ([05e9fd8](https://github.com/jmlweb/hyntx/commit/05e9fd852648623f72648acbc16dafe44d4d8739))
- **cli:** add verbose/debug mode with --verbose flag ([a2b4bc0](https://github.com/jmlweb/hyntx/commit/a2b4bc0c058761f5c1c86de70ec34d803c7a96fc))
- **config:** add project-specific configuration file support ([df20058](https://github.com/jmlweb/hyntx/commit/df2005860bff93490f535e8f60c942b5cd4688f2))
- **core:** implement centralized logging system ([ac09452](https://github.com/jmlweb/hyntx/commit/ac0945220842cb6df38be35786178cb74bc2027f))
- **providers:** add centralized retry logic with exponential backoff ([9669ee1](https://github.com/jmlweb/hyntx/commit/9669ee16af1f7993f4773212ae329b4a05c723a3))
- **providers:** add rate limiting to prevent 429 errors ([fe0897e](https://github.com/jmlweb/hyntx/commit/fe0897e5495b79c25f433e8c9c2156e58987e7d3))
- **reporter:** add Markdown output format support ([208829e](https://github.com/jmlweb/hyntx/commit/208829e02f2fd8bbc893c16e1958e5135b1d2c3c))

### Documentation

- Add future plans for monorepo migration ([2811f09](https://github.com/jmlweb/hyntx/commit/2811f09f328a8aab60805a9695883db9da054f2d))

## 1.0.0 (2025-12-24)

### Features

- **cli:** integrate multi-provider factory with automatic fallback ([903fd4e](https://github.com/jmlweb/hyntx/commit/903fd4e8c475d8ef7ef486e9bceae17aa5ee1363))
- **core:** implement analyzer with map-reduce batching ([354cb46](https://github.com/jmlweb/hyntx/commit/354cb46274815f1f835edae8f2b9fedd36532ec8))
- **core:** implement basic CLI entry point ([f6124d1](https://github.com/jmlweb/hyntx/commit/f6124d1ed220a1e4ea8df6ea5af550cd9d07d442)), closes [#7](https://github.com/jmlweb/hyntx/issues/7)
- **core:** implement basic JSONL log reader ([a9addcc](https://github.com/jmlweb/hyntx/commit/a9addcc9e7787c8dc97dff3fe3fa47d38622c294))
- **core:** implement schema validator for log format resilience ([6681049](https://github.com/jmlweb/hyntx/commit/6681049bc86f93af5603ab6f26cc9d45fa07cc10))
- **core:** implement secret sanitizer with comprehensive PII detection ([d19e2d6](https://github.com/jmlweb/hyntx/commit/d19e2d6c04c31fe3ee484e620474d7d43c4b853b))
- **core:** implement terminal reporter with visual UI ([29f573e](https://github.com/jmlweb/hyntx/commit/29f573e30464e2bd8e20e098a6a8814dda759ba0))
- **lint:** add eslint rules to enforce code conventions ([f2ece55](https://github.com/jmlweb/hyntx/commit/f2ece55275b51f3933b8245bb1b3007a2fd6ff5c))
- **log-reader:** implement complete log reading with filters ([d7bef2e](https://github.com/jmlweb/hyntx/commit/d7bef2e85336f2e9759ab779ee8b61e5f850d085))
- **providers:** implement Anthropic provider (Claude API) ([3ca8e06](https://github.com/jmlweb/hyntx/commit/3ca8e0665b310fb410dfa3c680200213db4da073))
- **providers:** implement base provider and Ollama integration ([de5162b](https://github.com/jmlweb/hyntx/commit/de5162bf6d6c24c03400f99228dad4db79d2f4ee))
- **providers:** implement Google provider (Gemini API) ([4661a24](https://github.com/jmlweb/hyntx/commit/4661a24f590fb2df07c382235cee21e3f5afc1f5))
- **providers:** implement multi-provider factory with fallback ([5013628](https://github.com/jmlweb/hyntx/commit/5013628dd42a04f8013829d0a57150022163588d))
- **reminder:** implement periodic reminder system ([d765db9](https://github.com/jmlweb/hyntx/commit/d765db99b946d51b4c20973e0abaf7b105ea20db))
- **setup:** implement initial interactive setup ([6fa5d34](https://github.com/jmlweb/hyntx/commit/6fa5d3457928379c812e0b683a82da6e8f103268))
- **types:** implement TypeScript type system and project foundation ([a9d3faa](https://github.com/jmlweb/hyntx/commit/a9d3faa5274defa0d6a8f84ef0c3657232b3ee18))
- **utils:** implement environment config and path constants ([4f98371](https://github.com/jmlweb/hyntx/commit/4f98371de3d195ecbedd7541634d93fed048e0e5))

### Bug Fixes

- **test:** prevent mock pollution in shell-config tests ([0559343](https://github.com/jmlweb/hyntx/commit/05593439aa68ee822ac7d31219d00a7f6d511d9c))
- workflow ([19f189b](https://github.com/jmlweb/hyntx/commit/19f189b3475f51f17984d349c8b268188f05b225))

### Documentation

- add e2e task ([10277bf](https://github.com/jmlweb/hyntx/commit/10277bf699dc3b29fc4984fd552765c3766c8a37))
- add technical debt documentation and analyze-debt command ([0b86e19](https://github.com/jmlweb/hyntx/commit/0b86e1996af4eb62dbbf6ab76bfeb5bded029443))
- add three new tasks to roadmap ([2c46b17](https://github.com/jmlweb/hyntx/commit/2c46b17c465ecc600c0d68eb2b0765f37711327c))
- align Node.js version requirement to 22+ ([79d043d](https://github.com/jmlweb/hyntx/commit/79d043d1fa6aba0b936d3db0c993990d77fe7686))
- document dummy deployment ([9463bfa](https://github.com/jmlweb/hyntx/commit/9463bfafc782d032a55ca9e4bf4eedab6ef520aa))
- dummy deployment ([5217837](https://github.com/jmlweb/hyntx/commit/5217837f1dbf52059946764f1bb4d0f7a5d250a4))
- ideas ([df01d71](https://github.com/jmlweb/hyntx/commit/df01d718f30cbb4cec636dc7e72d74aeb99392d1))
- ideas management system ([8e67d59](https://github.com/jmlweb/hyntx/commit/8e67d59fa33fd4f63abafccf1a2c218a75c45193))
- **ideas:** add new ideas and fix markdown formatting ([c1306c2](https://github.com/jmlweb/hyntx/commit/c1306c2a470979a8c6ba4bf9e9a675cb4b8a62a8))
- improve backlog and docs ([d9db5c5](https://github.com/jmlweb/hyntx/commit/d9db5c5f7af959c27eb6141ce0b2ebac6a572552))
- improve docs and commands ([aca6b7c](https://github.com/jmlweb/hyntx/commit/aca6b7cc20c01e24f782699d002fe4cd5db0aa4e))
- optimize tasks management ([3ada5df](https://github.com/jmlweb/hyntx/commit/3ada5df6131943c11491fc65084f43b4cacff639))
- reprioritization ([2581a48](https://github.com/jmlweb/hyntx/commit/2581a481de8442b00440f84d1beb614cb983d59f))
- update specs and architecture for setup implementation ([e422226](https://github.com/jmlweb/hyntx/commit/e422226c671b5558a4b758a8153c25a4050e4e6d))

### Code Refactoring

- Improve PII redaction order and Chilean RUN regex ([7d6afec](https://github.com/jmlweb/hyntx/commit/7d6afec9b046f29437ae54cd7f85baa0c3ed9e18))
