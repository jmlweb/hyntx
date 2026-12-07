---
id: LRN-015
title: Tool-scoped flag rules need a quote-aware span: LDAP filters contain & and |
status: active
tags: [sanitizer, security, regex]
task: TSK-022
created: 2026-12-07
---

The usual `[^|;&\n]*?` span between a tool name and its flag stops at the first `&` or `|` even inside quotes, so `ldapsearch -b dc=x "(&(uid=bob))" -w pw` leaked the password (same for a quoted Mongo URI with `&`). Use a quote-aware span `(?:"[^"\n]*"|'[^'\n]*'|[^|;&\n"'])*?`: quoted args are skipped whole, an unquoted pipe still ends the command. Also, a bare tool word anywhere on the line anchors the rule: `docker run --name mongo -p 27017:27017` matched the mongo -p rule; skip values shaped like `host:container` port mappings. `ssh mongo -p 2222` is still redacted (over-redaction, harmless).
