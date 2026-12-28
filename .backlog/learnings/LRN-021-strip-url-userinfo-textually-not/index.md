---
id: LRN-021
title: Strip URL userinfo textually, not with new URL(): invalid URLs still carry the password
status: active
tags: [sanitizer, security, engines]
task: TSK-020
created: 2026-12-28
---

An OLLAMA_HOST whose password holds an unescaped "/" (http://admin:x/secret@host) is not a valid URL, so new URL() throws, and redactURLCredentials misses it because its userinfo class stops at "/". fetch then quotes the whole URL in its error ("Failed to parse URL from ..."), as it does for valid URLs with credentials, which it always refuses.

displayOllamaHost (src/engines/ollama.ts) therefore cuts at the last "@", and the raw host is also replaced inside the fetch error message. Running sanitizeReport on the note alone does not cover this case.

Also: quote engine output with excerpt() (src/utils/text.ts), never slice(). A token cut at the length limit no longer matches its redaction pattern.
