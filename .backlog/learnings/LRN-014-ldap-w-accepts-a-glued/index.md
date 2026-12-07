---
id: LRN-014
title: LDAP -w accepts a glued password; mongo -p is never the port
status: active
tags: [sanitizer, security, regex]
task: TSK-022
created: 2026-12-07
---

OpenLDAP clients parse flags with getopt, so `ldapsearch -wSECRET` is as valid as `-w SECRET`; the rule allows optional whitespace after -w. Uppercase -W prompts and must stay untouched (rules are case-sensitive). In the MongoDB tools -p is always the password (the port is --port), unlike redis-cli/psql, so -p can be redacted for every mongo* tool. smbclient's password is only the part after `%` in `-U user%pass`; a bare `-U user` prompts. Redaction for these rules keeps the surrounding quotes via a replacer function instead of a $1 template.
