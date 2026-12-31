---
id: RPT-043
title: Compressed IPv6 addresses such as 2001:db8::1 are not redacted
type: security
severity: low
status: triaged
created: 2026-12-31
triaged: 2026-12-31
task-id: TSK-044
---

### Description

`redactIPv6` says it handles "`::` for zero compression", but only the full eight-group form is redacted whole (src/core/sanitizer.ts:817-824). The second alternative, `(?:[0-9a-fA-F]{1,4}:){1,7}::\b`, needs three colons in a row, because each group already consumes one. The third starts at `::`, so it leaves the prefix in front of it, and it needs at least two groups after the `::`.

IPv6 addresses are normally written compressed, so the common form gets through. IPv4 addresses are redacted. The existing tests (src/core/sanitizer.test.ts:638-651) cover only the full form and `::1`.

### Reproduction

Observed from `sanitize` at 306a967:

```
"ping fe80::1"                            => "ping fe80::1"
"ssh root@2001:db8::1"                    => "ssh root@2001:db8::1"
"host 2a02:9130:84a1::5"                  => "host 2a02:9130:84a1::5"
"2001:db8::8a2e:370:7334"                 => "2001:db8[REDACTED_IPV6]"
"2001:0db8:85a3:0000:0000:8a2e:0370:7334" => "[REDACTED_IPV6]"
```

### Expected

Compressed addresses are redacted whole. `::1`, `std::vector` and `a::b` stay as they are.

### Severity

Low: an address is not a credential, but it can identify a home connection or a server, and it reaches the Report, the engine prompt and shared HTML or markdown files.
