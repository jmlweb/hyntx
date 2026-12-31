/**
 * Secret Sanitizer for Hyntx
 *
 * This module provides functionality to automatically redact secrets and sensitive
 * information from prompts before sending them to AI providers.
 */

/**
 * Result of sanitizing a single text.
 */
export type SanitizeResult = {
  readonly text: string;
  readonly redacted: number;
};

/**
 * Redacts OpenAI API keys (sk-*).
 *
 * @param text - Text to process
 * @returns Text with OpenAI API keys redacted
 */
function redactOpenAIKeys(text: string): string {
  // Legacy keys are sk-<48 alnum>; project/service-account keys are
  // sk-proj-... with dashes and underscores in the body.
  return text
    .replace(/(?<![A-Za-z0-9])sk-[a-zA-Z0-9]{48,}/g, '[REDACTED_OPENAI_KEY]')
    .replace(
      /(?<![A-Za-z0-9])sk-(?:proj|svcacct|admin)-[A-Za-z0-9_-]{20,}/g,
      '[REDACTED_OPENAI_KEY]',
    );
}

/**
 * Redacts Anthropic API keys (sk-ant-*).
 *
 * @param text - Text to process
 * @returns Text with Anthropic API keys redacted
 */
function redactAnthropicKeys(text: string): string {
  // Real keys are sk-ant-api03-<~93 chars of [A-Za-z0-9_-]>; the underscore
  // is part of the key body, so stopping at it would leak the tail.
  return text.replace(/sk-ant-[a-zA-Z0-9_-]+/g, '[REDACTED_ANTHROPIC_KEY]');
}

/**
 * Redacts AWS credentials (AKIA*).
 *
 * @param text - Text to process
 * @returns Text with AWS credentials redacted
 */
function redactAWSCredentials(text: string): string {
  // AWS access keys start with AKIA and are 20 characters long
  // Pattern: AKIA[0-9A-Z]{16}
  return text.replace(/AKIA[0-9A-Z]{16}/g, '[REDACTED_AWS_KEY]');
}

/**
 * Redacts Atlassian API tokens (ATATT...): a base64url body, then = (or %3D in
 * a URL) and a checksum. Runs before the Bearer rule, whose alphabet allows =
 * only at the end and would leave the checksum behind.
 *
 * @param text - Text to process
 * @returns Text with Atlassian API tokens redacted
 */
function redactAtlassianTokens(text: string): string {
  return text.replace(
    /\bATATT[A-Za-z0-9_-]{15,}(?:(?:=|%3[Dd])[A-Za-z0-9_-]+)?/g,
    '[REDACTED_ATLASSIAN_TOKEN]',
  );
}

/**
 * Redacts Bearer tokens.
 *
 * @param text - Text to process
 * @returns Text with Bearer tokens redacted
 */
function redactBearerTokens(text: string): string {
  // Bearer tokens: Handles various patterns like:
  // - "Bearer <token>"
  // - "Bearer token: <token>"
  // - "Authorization: Bearer <token>"
  // - "Bearer: <token>"
  // Pattern matches Bearer (case-insensitive) followed by optional "token:" or ":"
  // and then a token string (typically 20+ characters).
  // The token alphabet is RFC 6750 b64token, so base64 tokens with + / and
  // = padding, and tokens with ~, are redacted whole instead of leaking a tail.
  return text.replace(
    /Bearer(?:\s+token)?:?\s+[A-Za-z0-9._~+/-]{20,}=*/gi,
    'Bearer [REDACTED_TOKEN]',
  );
}

/**
 * Redacts well-known provider tokens (GitHub, GitLab, Docker Hub, Databricks,
 * Square, Slack, Google, Stripe, SendGrid, JWT), Google OAuth client secrets and access tokens
 * (ya29.), Stripe webhook signing secrets (base64 Svix-style ones included,
 * hence + / and = padding) and Slack and Discord webhook URLs. Anyone holding a webhook URL can post to the
 * channel, so the whole path after its fixed prefix is the credential.
 * Shell commands and error output shown in reports often carry these.
 *
 * @param text - Text to process
 * @returns Text with provider tokens redacted
 */
function redactProviderTokens(text: string): string {
  return text
    .replace(/\bgh[pousr]_[A-Za-z0-9]{36,}\b/g, '[REDACTED_GITHUB_TOKEN]')
    .replace(/\bgithub_pat_[A-Za-z0-9_]{22,}\b/g, '[REDACTED_GITHUB_TOKEN]')
    .replace(/\bhf_[A-Za-z0-9]{30,}\b/g, '[REDACTED_HF_TOKEN]')
    .replace(/\bnpm_[A-Za-z0-9]{30,}\b/g, '[REDACTED_NPM_TOKEN]')
    .replace(/\bdckr_pat_[A-Za-z0-9_-]{20,}/g, '[REDACTED_DOCKER_TOKEN]')
    .replace(
      // Personal, runner, deploy, pipeline trigger, CI job and OAuth app tokens.
      // CI job tokens can be JWTs, so the dot-separated segments belong to them.
      /\bgl(?:pat|rt|dt|ptt|cbt|oas)-[A-Za-z0-9_-]{20,}(?:\.[A-Za-z0-9_-]+)*/g,
      '[REDACTED_GITLAB_TOKEN]',
    )
    .replace(/\bdapi[0-9a-f]{32,}(?:-\d+)?/g, '[REDACTED_DATABRICKS_TOKEN]')
    .replace(/\bsq0atp-[A-Za-z0-9_-]{22,}/g, '[REDACTED_SQUARE_TOKEN]')
    .replace(/\bxox[abprs]-[A-Za-z0-9-]{10,}/g, '[REDACTED_SLACK_TOKEN]')
    .replace(/\bxapp-\d+-[A-Za-z0-9-]{10,}/g, '[REDACTED_SLACK_TOKEN]')
    .replace(/\bGOCSPX-[A-Za-z0-9_-]{20,}/g, '[REDACTED_GOOGLE_CLIENT_SECRET]')
    .replace(
      // Dot-separated segments: a trailing sentence period stays out of the match.
      /\bya29\.(?=[A-Za-z0-9._-]{20})[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*/g,
      '[REDACTED_GOOGLE_TOKEN]',
    )
    .replace(
      /\bwhsec_[A-Za-z0-9+/]{24,}={0,2}/g,
      '[REDACTED_STRIPE_WEBHOOK_SECRET]',
    )
    .replace(
      /(\bhooks\.slack\.com\/(?:services|workflows|triggers)\/)[A-Za-z0-9_/-]+/g,
      '$1[REDACTED_SLACK_WEBHOOK]',
    )
    .replace(
      /(\b(?:discord|discordapp)\.com\/api\/(?:v\d+\/)?webhooks\/\d+\/)[A-Za-z0-9_-]+/g,
      '$1[REDACTED_DISCORD_WEBHOOK]',
    )
    .replace(
      /\bAIza[0-9A-Za-z_-]{35}(?![0-9A-Za-z_-])/g,
      '[REDACTED_GOOGLE_KEY]',
    )
    .replace(
      /\bSG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43}(?![A-Za-z0-9_-])/g,
      '[REDACTED_SENDGRID_KEY]',
    )
    .replace(
      /\b[sr]k_(?:live|test)_[A-Za-z0-9]{16,}\b/g,
      '[REDACTED_STRIPE_KEY]',
    )
    .replace(
      /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g,
      '[REDACTED_JWT]',
    );
}

/**
 * Redacts values assigned to secret-looking names (TOKEN=..., "password": ...,
 * AccountKey=...) and the sig parameter of Azure SAS URLs.
 * Variable references such as $TOKEN are left alone.
 *
 * @param text - Text to process
 * @returns Text with assigned secret values redacted
 */
function redactSecretAssignments(text: string): string {
  const passwordName =
    '[A-Za-z0-9_-]*(?:password|passwd|passphrase|pwd)[A-Za-z0-9_-]*';
  const otherName =
    '[A-Za-z0-9_-]*(?:token|secret|api[_-]?key|apikey|access[_-]?key|account[_-]?key|private[_-]?key|credential)[A-Za-z0-9_-]*';
  // Words that follow "password:" in prose or type annotations, not secrets.
  const notAValue =
    '(?!\\$|\\[REDACTED|(?:string|number|boolean|str|int|any|null|none|true|false|undefined|required|optional|hash|hashed|field|input|here|is|was|for|to|and|or|the|a|an)\\b)';
  return text
    // Quoted values may hold spaces ("two words"); the quotes stay.
    .replace(
      new RegExp(
        `\\b((?:${passwordName}|${otherName})["']?\\s*[=:]\\s*)(["'])(?!\\$|\\[REDACTED)[^"'\\n]{4,200}\\2`,
        'gi',
      ),
      '$1$2[REDACTED_SECRET]$2',
    )
    .replace(
      new RegExp(
        `\\b(${passwordName}["']?\\s*[=:]\\s*["']?)${notAValue}[^\\s"'&,;)]{3,}`,
        'gi',
      ),
      '$1[REDACTED_SECRET]',
    )
    .replace(
      new RegExp(
        `\\b(${otherName}["']?\\s*[=:]\\s*["']?)${notAValue}[^\\s"'&,;)]{8,}`,
        'gi',
      ),
      '$1[REDACTED_SECRET]',
    )
    // Azure SAS signature: "sig" is too short a word to be a name above.
    .replace(
      /([?&]sig=)(?!\$|\[REDACTED)[^\s&#"',;)]+/gi,
      '$1[REDACTED_SECRET]',
    );
}

const SHELL_ARGUMENT = /"[^"\n]*"|'[^'\n]*'|[^\s"']+/g;

/** `htpasswd [flags] [file] user password`, flags possibly clustered. */
const HTPASSWD_COMMAND =
  /((?<![\w.-])htpasswd((?:\s+(?:-C\s+\d+|-[A-Za-z]+))+))((?:\s+(?:"[^"\n]*"|'[^'\n]*'|[^\s"'|;&-][^\s"'|;&]*))+)/g;

/**
 * Redacts the password argument of `htpasswd -b`. The password is the last of
 * two positional arguments with `-n` (user, password) and of three without it
 * (file, user, password).
 */
function redactHtpasswdPassword(
  match: string,
  commandAndFlags: string,
  flags: string,
  positionals: string,
): string {
  const flagLetters = flags.replace(/-C\s+\d+/g, '');
  if (!/-[A-Za-z]*b/.test(flagLetters)) {
    return match;
  }
  const passwordPosition = /-[A-Za-z]*n/.test(flagLetters) ? 1 : 2;
  const password = [...positionals.matchAll(SHELL_ARGUMENT)][passwordPosition];
  if (password === undefined || /^["']?(?:\$|\[REDACTED)/.test(password[0])) {
    return match;
  }
  const quote = /^["']/.test(password[0]) ? password[0].charAt(0) : '';
  const before = positionals.slice(0, password.index);
  const after = positionals.slice(password.index + password[0].length);
  return `${commandAndFlags}${before}${quote}[REDACTED_SECRET]${quote}${after}`;
}

/**
 * The text between a tool name and its flag: stops at a pipe, `;` or `&` that
 * ends the command, but not at one inside quotes (`"(&(uid=bob))"`).
 */
const SPAN_TO_FLAG = String.raw`(?:"[^"\n]*"|'[^'\n]*'|[^|;&\n"'])*?`;

const FLAG_VALUE = String.raw`("[^"\n]*"|'[^'\n]*'|[^\s"']+)`;

/**
 * `mongosh -u admin -p x` and the other MongoDB tools; -p is never the port.
 * A `host:container` value is docker's -p (`docker run --name mongo -p 1:2`).
 */
const MONGO_PASSWORD_FLAG = new RegExp(
  String.raw`((?<![\w.-])mongo(?:sh|dump|restore|export|import)?(?![\w.-])${SPAN_TO_FLAG}\s-p(?:=|\s+))(?!["']?\$|\[REDACTED|-|[\d.]+:\d+(?::\d+)?(?:\/\w+)?(?![^\s"']))${FLAG_VALUE}`,
  'g',
);

/** `ldapsearch -w x`; getopt also accepts it glued (`-wx`). -W prompts. */
const LDAP_PASSWORD_FLAG = new RegExp(
  String.raw`((?<![\w.-])ldap(?:search|modify|add|delete|passwd)(?![\w.-])${SPAN_TO_FLAG}\s-w\s*)(?!["']?\$|\[REDACTED|-)${FLAG_VALUE}`,
  'g',
);

/** `smbclient -U user%password`; a bare `-U user` makes smbclient prompt. */
const SMBCLIENT_USER_FLAG = new RegExp(
  String.raw`((?<![\w.-])smbclient(?![\w.-])${SPAN_TO_FLAG}\s(?:-U|--user)(?:=|\s+)?)${FLAG_VALUE}`,
  'g',
);

/**
 * `aws configure set aws_secret_access_key x` takes the value as the next
 * argument, with no `=`. Real values are 40+ base64 characters, so a short
 * unquoted word is prose ("the aws_secret_access_key is ..."), not a secret.
 */
const AWS_CLI_SECRET = new RegExp(
  String.raw`((?<![\w-])aws_(?:secret_access_key|session_token|security_token)\s+)(?!["']?\$|\[REDACTED|-)("[^"\n]+"|'[^'\n]+'|[^\s"']{16,})`,
  'gi',
);

/**
 * An `ssh-keygen` command up to the pipe, `;` or `&` that ends it. It can
 * carry two passphrases (`-p -P old -N new`), so its flags are walked as a
 * whole rather than matched one per tool name.
 */
const SSH_KEYGEN_COMMAND = new RegExp(
  String.raw`(?<![\w.-])ssh-keygen(?![\w.-])(?:"[^"\n]*"|'[^'\n]*'|[^|;&\n"'])*`,
  'g',
);

/**
 * `-N` (new) and `-P` (old passphrase), possibly glued. Quoted arguments are
 * matched first so a `-N` inside a comment (`-C "a -N b"`) is skipped. An
 * empty passphrase or a variable is not a secret.
 */
const SSH_KEYGEN_PASSPHRASE_FLAG = new RegExp(
  String.raw`("[^"\n]*"|'[^'\n]*')|(\s-[NP]\s*)(?!["']?\$|\[REDACTED|-|""|'')${FLAG_VALUE}`,
  'g',
);

function redactSshKeygenPassphrases(command: string): string {
  return command.replace(
    SSH_KEYGEN_PASSPHRASE_FLAG,
    (match: string, quoted: string | undefined, flag: string, value: string) =>
      quoted === undefined ? `${flag}${redactShellArgument(value)}` : match,
  );
}

/** Replaces a shell argument with the redaction marker, keeping its quotes. */
function redactShellArgument(argument: string): string {
  const quote = /^["']/.test(argument) ? argument.charAt(0) : '';
  return `${quote}[REDACTED_SECRET]${quote}`;
}

function redactFlagValue(_match: string, flag: string, value: string): string {
  return `${flag}${redactShellArgument(value)}`;
}

/** Keeps the user of `user%password` and redacts the password after `%`. */
function redactSmbclientPassword(
  match: string,
  flag: string,
  credentials: string,
): string {
  const quote = /^["']/.test(credentials) ? credentials.charAt(0) : '';
  const inner = quote === '' ? credentials : credentials.slice(1, -1);
  const separator = inner.indexOf('%');
  const password = inner.slice(separator + 1);
  if (separator === -1 || /^(?:\$|\[REDACTED)/.test(password)) {
    return match;
  }
  return `${flag}${quote}${inner.slice(0, separator + 1)}[REDACTED_SECRET]${quote}`;
}

/**
 * Redacts secrets passed on command lines and in HTTP headers: `--password x`,
 * `mysql -pSECRET`, `docker login -p x`, `sshpass -p x`, `redis-cli -a x`,
 * `curl -u user:pass`, `openssl -passin pass:x`, `zip -P x`, `7z -px`,
 * `htpasswd -nb user x`, `mongosh -p x`, `ldapsearch -w x`,
 * `smbclient -U user%x`, `aws configure set aws_secret_access_key x`,
 * `ssh-keygen -P old -N new`,
 * `Authorization: Basic ...`, `Cookie: ...`.
 *
 * @param text - Text to process
 * @returns Text with command-line and header secrets redacted
 */
function redactCommandLineSecrets(text: string): string {
  return text
    .replace(
      /(--?(?:password|passwd|passphrase|pass|(?:src|dest)?(?:store|key)pass|token|secret|api[-_]?key|access[-_]?token|auth[-_]?token|client[-_]?secret|private[-_]?key)(?:=|\s+))(?!\$|\[REDACTED|-)("[^"\n]*"|'[^'\n]*'|[^\s"']+)/gi,
      '$1[REDACTED_SECRET]',
    )
    .replace(
      /(\bmysql(?:dump|admin)?\b[^|;&\n]*?\s)-p(?!\s|\$|\[REDACTED)("[^"\n]*"|'[^'\n]*'|\S+)/g,
      '$1-p[REDACTED_SECRET]',
    )
    .replace(
      /(\b(?:docker\s+login|sshpass)\b[^|;&\n]*?\s-p(?:=|\s+)?)(?!\$|\[REDACTED|-)("[^"\n]*"|'[^'\n]*'|[^\s"']+)/g,
      '$1[REDACTED_SECRET]',
    )
    .replace(
      // Only -a: redis-cli -p is the port.
      /(\bredis-cli\b[^|;&\n]*?\s-a(?:=|\s+)?)(?!\$|\[REDACTED|-)("[^"\n]*"|'[^'\n]*'|[^\s"']+)/g,
      '$1[REDACTED_SECRET]',
    )
    .replace(
      // Only the pass: source; env:, file: and fd: name where the secret is.
      /(\s-pass(?:in|out)?\s+pass:)(?!\$|\[REDACTED)[^\s"']+/g,
      '$1[REDACTED_SECRET]',
    )
    .replace(
      /(\s-pass(?:in|out)?\s+(["'])pass:)(?!\$|\[REDACTED)[^"'\n]+(?=\2)/g,
      '$1[REDACTED_SECRET]',
    )
    .replace(
      // Only -P: unzip -p means "extract to stdout".
      /((?<![\w.-])(?:zip|unzip)\b[^|;&\n]*?\s-P(?:=|\s+))(?!\$|\[REDACTED|-)("[^"\n]*"|'[^'\n]*'|[^\s"']+)/g,
      '$1[REDACTED_SECRET]',
    )
    .replace(
      // 7z takes the password glued to -p; a bare -p asks for it.
      /((?<![\w.-])7z[ar]?\b[^|;&\n]*?\s-p)(?!\$|\[REDACTED|\s|-)("[^"\n]*"|'[^'\n]*'|\S+)/g,
      '$1[REDACTED_SECRET]',
    )
    .replace(HTPASSWD_COMMAND, redactHtpasswdPassword)
    .replace(MONGO_PASSWORD_FLAG, redactFlagValue)
    .replace(LDAP_PASSWORD_FLAG, redactFlagValue)
    .replace(SMBCLIENT_USER_FLAG, redactSmbclientPassword)
    .replace(AWS_CLI_SECRET, redactFlagValue)
    .replace(SSH_KEYGEN_COMMAND, redactSshKeygenPassphrases)
    .replace(
      /(\bcurl\b[^|;&\n]*?\s(?:-u|--user)[=\s]+)(?!\$|\[REDACTED)("[^"\n]*"|'[^'\n]*'|\S+)/g,
      '$1[REDACTED_SECRET]',
    )
    .replace(
      /(\bAuthorization:\s*)(?!Bearer\b|\[REDACTED)\w+\s+[^\s"']+/gi,
      '$1[REDACTED_AUTH]',
    )
    .replace(
      /(\b(?:Set-)?Cookie:\s*)(?!\[REDACTED)[^\n"']+/gi,
      '$1[REDACTED_COOKIE]',
    );
}

/** A 40-hex string next to these words is a commit id, not a credential. */
const GIT_CONTEXT =
  /(?:\bgit\b|\b(?:commit|revert|cherry-pick|rebase|merge|checkout|reset|HEAD)\b|\.\.\.?)[^\n]{0,40}$/i;

/**
 * Redacts long opaque identifiers (hex digests, zone/account ids, base64
 * blobs). Quoted shell commands carry them and reports get shared. Slugs with
 * dashes, paths and UUIDs are left alone so quotes stay readable.
 *
 * @param text - Text to process
 * @returns Text with opaque identifiers redacted
 */
function redactOpaqueIds(text: string): string {
  return text
    .replace(
      /(?<![A-Za-z0-9])[0-9a-fA-F]{32,}(?![A-Za-z0-9])/g,
      (match: string, offset: number, whole: string) =>
        match.length === 40 &&
        GIT_CONTEXT.test(whole.slice(Math.max(0, offset - 60), offset))
          ? match
          : '[REDACTED_ID]',
    )
    .replace(
      /(?<![A-Za-z0-9+/=])[A-Za-z0-9+/]{24,}={1,2}(?![A-Za-z0-9])/g,
      '[REDACTED_ID]',
    )
    .replace(
      /(?<![A-Za-z0-9])[A-Za-z0-9]{32,}(?![A-Za-z0-9])/g,
      (match: string) =>
        /[a-z]/.test(match) && /[A-Z]/.test(match) && /\d/.test(match)
          ? '[REDACTED_ID]'
          : match,
    );
}

/**
 * Redacts credentials in URLs (https://user:pass@example.com).
 *
 * @param text - Text to process
 * @returns Text with URL credentials redacted
 */
function redactURLCredentials(text: string): string {
  // Any scheme (postgres://, redis://, amqp://...) and any host: a colon in
  // the userinfo means there is a password. The greedy class runs to the last
  // "@" before the path, so passwords containing "@" are covered too.
  return text
    .replace(
      /(\b[a-z][a-z0-9+.-]*:\/\/)[^\s/?#@:]*:[^\s/?#]*@/gi,
      '$1[REDACTED_URL_CREDENTIAL]@',
    )
    .replace(
      /(\b(?:https?|ftp):\/\/)[^\s/?#@:[\]]+@/gi,
      '$1[REDACTED_URL_CREDENTIAL]@',
    );
}

/**
 * Redacts email addresses.
 *
 * @param text - Text to process
 * @returns Text with email addresses redacted
 */
function redactEmails(text: string): string {
  return text.replace(
    /[a-zA-Z0-9._+-]+@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g,
    (match: string, host: string, offset: number, whole: string) => {
      // `ssh user@host` and `git@github.com` are connection targets, not
      // mail addresses: keep the host readable, hide the account name.
      const before = whole.slice(Math.max(0, offset - 160), offset);
      const isRemoteTarget = /\b(?:ssh|scp|sftp|rsync|mosh)\b[^\n|;&]*$/.test(
        before,
      );
      if (isRemoteTarget) {
        return `[REDACTED_USER]@${host}`;
      }
      return match.startsWith('git@') ? match : '[REDACTED_EMAIL]';
    },
  );
}

/**
 * Redacts private keys in PEM format.
 *
 * @param text - Text to process
 * @returns Text with PEM private keys redacted
 */
function redactPEMKeys(text: string): string {
  // A block cut off by truncation has no END line; everything after the
  // BEGIN marker is key material then.
  return text
    .replace(
      /-----BEGIN\s+[A-Z\s]*PRIVATE\s+KEY-----[\s\S]*?-----END\s+[A-Z\s]*PRIVATE\s+KEY-----/g,
      '[REDACTED_PEM_KEY]',
    )
    .replace(
      /-----BEGIN\s+[A-Z\s]*PRIVATE\s+KEY-----[\s\S]*$/,
      '[REDACTED_PEM_KEY]',
    );
}

/**
 * Redacts age encryption secret keys (the identities in age and SOPS key
 * files). Their body is Bech32, either all upper or all lower case, which the
 * mixed-case opaque-id rule does not catch.
 *
 * @param text - Text to process
 * @returns Text with age secret keys redacted
 */
function redactAgeSecretKeys(text: string): string {
  return text.replace(
    /\bAGE-SECRET-KEY-1[QPZRY9X8GF2TVDW0S3JN54KHCE6MUA7L]{58}(?![A-Za-z0-9])/gi,
    '[REDACTED_AGE_KEY]',
  );
}

/**
 * Redacts person names detected through greeting patterns.
 *
 * Detects names that appear after common greetings like:
 * - "Hi John", "Hello Mary", "Hey Sarah"
 * - "Dear John", "Hi there, John"
 *
 * @param text - Text to process
 * @returns Text with names redacted
 */
function redactNames(text: string): string {
  // Greeting + capitalized word is also "Hey Claude" or "Hello World", so
  // product names and common greeting targets are not names.
  const notNames = new Set([
    'claude',
    'world',
    'anthropic',
    'openai',
    'chatgpt',
    'gpt',
    'gemini',
    'copilot',
    'cursor',
    'codex',
    'assistant',
    'bot',
    'friend',
    'buddy',
    'mate',
    'sir',
    'madam',
    'again',
    'back',
    'there',
    'everyone',
    'all',
    'team',
    'guys',
    'folks',
    'people',
    'hyntx',
  ]);
  return text.replace(
    /\b(?:[Hh]i|[Hh]ello|[Hh]ey|[Dd]ear|[Gg]reetings|[Gg]ood\s+(?:morning|afternoon|evening))\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?(?:\s+[A-Z][a-z]+)?)\b/g,
    (match: string, name: string) => {
      const first = name.split(/\s+/)[0] ?? '';
      return name.length >= 2 && !notNames.has(first.toLowerCase())
        ? match.replace(name, '[REDACTED_NAME]')
        : match;
    },
  );
}

/**
 * Redacts phone numbers.
 *
 * Covers:
 * - International numbers with a + prefix and 9 to 15 digits, unbroken or
 *   grouped with single spaces, dots or dashes: +34612345678,
 *   +34 612 345 678, +44 7700 900123, +34.612.345.678, +1 555 123 4567
 * - US numbers in the 3-3-4 layout: (555) 123-4567, 555-123-4567,
 *   555.123.4567, 1-555-123-4567
 * - Exactly 10 unbroken digits after a label such as "phone", "tel" or
 *   "mobile": Phone: 5551234567
 *
 * Bare digit runs without a + prefix or a label are left untouched.
 *
 * @param text - Text to process
 * @returns Text with phone numbers redacted
 */
function redactPhoneNumbers(text: string): string {
  // Separated forms are distinctive enough on their own. A bare run of digits
  // (epoch timestamps, counters) is only a phone number next to a label.
  // International numbers run first so a grouped one is redacted whole rather
  // than having a US-looking fragment cut out of it. Separators are single
  // spaces, not \s, so a match never spans a line break.
  return text
    .replace(/(?<![\w.+])\+[0-9](?:[-. ]?[0-9]){8,14}\b/g, '[REDACTED_PHONE]')
    .replace(
      /(?:\+?1[-.\s])?\(?[0-9]{3}\)?[-.\s][0-9]{3}[-.\s][0-9]{4}\b/g,
      '[REDACTED_PHONE]',
    )
    .replace(
      /\b((?:phone|tel|telephone|tel[eé]fono|mobile|m[oó]vil|movil|cell|celular|fax|whatsapp)\s*(?:number|n[uú]mero|no\.?)?[\s:#-]*)([0-9]{10})\b/gi,
      '$1[REDACTED_PHONE]',
    );
}

/**
 * Redacts credit card numbers.
 *
 * Supports:
 * - Visa: 13 or 16 digits, starts with 4
 * - Mastercard: 16 digits, starts with 5
 * - Amex: 15 digits, starts with 34 or 37
 * - Diners Club: 14 digits, starts with 300-305, 36, or 38
 *
 * @param text - Text to process
 * @returns Text with credit card numbers redacted
 */
function redactCreditCards(text: string): string {
  // Issuer-shaped digit runs are only cards when the Luhn checksum holds;
  // that keeps timestamps and counters readable.
  return text.replace(
    /\b(?:(?:4\d{3}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{1,4})|(?:5[1-5]\d{2}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4})|(?:3[47]\d{2}[\s-]?\d{6}[\s-]?\d{5})|(?:3[068]\d[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}))\b/g,
    (match: string) =>
      passesLuhn(match.replace(/[\s-]/g, ''))
        ? '[REDACTED_CREDIT_CARD]'
        : match,
  );
}

/**
 * Redacts IBAN bank account numbers, compact or grouped in fours with spaces.
 *
 * Format: 2-letter country code, 2 check digits, 11-30 alphanumerics
 * (ISO 13616), e.g. "ES91 2100 0418 4502 0005 1332".
 *
 * @param text - Text to process
 * @returns Text with IBANs redacted
 */
function redactIBANs(text: string): string {
  // The mod-97 checksum keeps uppercase reference codes readable.
  return text.replace(
    /\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,7}(?: ?[A-Z0-9]{1,4})?\b/g,
    (match: string) =>
      passesIbanChecksum(match.replace(/ /g, '')) ? '[REDACTED_IBAN]' : match,
  );
}

function passesIbanChecksum(iban: string): boolean {
  if (iban.length < 15 || iban.length > 34) {
    return false;
  }
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  // Letters become 10-35; folding digit by digit avoids big integers.
  const remainder = rearranged
    .split('')
    .map((char) => parseInt(char, 36).toString())
    .join('')
    .split('')
    .reduce((acc, digit) => (acc * 10 + Number(digit)) % 97, 0);
  return remainder === 1;
}

function passesLuhn(digits: string): boolean {
  const sum = digits
    .split('')
    .reverse()
    .reduce((acc, char, i) => {
      const n = Number(char);
      const doubled = i % 2 === 1 ? n * 2 : n;
      return acc + (doubled > 9 ? doubled - 9 : doubled);
    }, 0);
  return digits.length >= 13 && sum % 10 === 0;
}

/**
 * Redacts US Social Security Numbers (SSN).
 *
 * Format: XXX-XX-XXXX or XXX XX XXXX or XXXXXXXXX
 *
 * @param text - Text to process
 * @returns Text with SSNs redacted
 */
function redactSSN(text: string): string {
  // First 3 digits cannot be 000, 666, or 900-999; middle cannot be 00; last
  // four cannot be 0000. Plain nine-digit runs need an SSN label.
  return text
    .replace(
      /\b(?!000|666|9\d{2})([0-9]{3})[-.\s](?!00)([0-9]{2})[-.\s](?!0000)([0-9]{4})\b/g,
      '[REDACTED_SSN]',
    )
    .replace(
      /\b((?:ssn|social\s+security(?:\s+number)?|seguro\s+social)[\s:#-]*)(?!000|666|9\d{2})[0-9]{3}(?!00)[0-9]{2}(?!0000)[0-9]{4}\b/gi,
      '$1[REDACTED_SSN]',
    );
}

/**
 * Redacts Spanish DNI (Documento Nacional de Identidad).
 *
 * Format: 8 digits followed by a letter (e.g., 12345678Z)
 *
 * @param text - Text to process
 * @returns Text with Spanish DNI redacted
 */
function redactSpanishDNI(text: string): string {
  // DNI: 8 digits + 1 letter
  return text.replace(/\b\d{8}[A-Z]\b/gi, '[REDACTED_SPANISH_DNI]');
}

/**
 * Redacts Spanish NIE (Número de Identidad de Extranjero).
 *
 * Format: X/Y/Z followed by 7 digits and a letter (e.g., X1234567L)
 *
 * @param text - Text to process
 * @returns Text with Spanish NIE redacted
 */
function redactSpanishNIE(text: string): string {
  // NIE: X/Y/Z + 7 digits + 1 letter
  return text.replace(/\b[XYZ]\d{7}[A-Z]\b/gi, '[REDACTED_SPANISH_NIE]');
}

/**
 * Redacts Mexican CURP (Clave Única de Registro de Población).
 *
 * Format: 18 alphanumeric characters (e.g., GARC800101HDFRRS09)
 *
 * @param text - Text to process
 * @returns Text with Mexican CURP redacted
 */
function redactMexicanCURP(text: string): string {
  // CURP: 4 letters + 6 digits + 1 letter (H/M) + 5 letters + 2 alphanumeric
  return text.replace(
    /\b[A-Z]{4}\d{6}[HM][A-Z]{5}[0-9A-Z]{2}\b/gi,
    '[REDACTED_MEXICAN_CURP]',
  );
}

/**
 * Redacts Brazilian CPF (Cadastro de Pessoas Físicas).
 *
 * Format: XXX.XXX.XXX-XX or XXXXXXXXXXX (11 digits)
 *
 * @param text - Text to process
 * @returns Text with Brazilian CPF redacted
 */
function redactBrazilianCPF(text: string): string {
  // The formatted shape is distinctive; eleven bare digits need a CPF label.
  return text
    .replace(/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/g, '[REDACTED_BRAZILIAN_CPF]')
    .replace(/\b(cpf[\s:#-]*)\d{11}\b/gi, '$1[REDACTED_BRAZILIAN_CPF]');
}

/**
 * Redacts UK National Insurance Number (NINO).
 *
 * Format: 2 letters, 6 digits, 1 letter (e.g., AB123456C)
 *
 * @param text - Text to process
 * @returns Text with UK NINO redacted
 */
function redactUKNINO(text: string): string {
  // NINO: 2 letters + 6 digits + 1 letter (with optional spaces)
  // Format: AB 12 34 56 C or AB123456C
  return text.replace(
    /\b[A-Z]{2}\s?\d{2}\s?\d{2}\s?\d{2}\s?[A-Z]\b/gi,
    '[REDACTED_UK_NINO]',
  );
}

/**
 * Redacts Chilean RUN (Rol Único Nacional).
 *
 * Format: 7-8 digits followed by a digit or 'K' (e.g., 12345678-9 or 1234567-K)
 *
 * @param text - Text to process
 * @returns Text with Chilean RUN redacted
 */
function redactChileanRUN(text: string): string {
  // RUN/RUT: 7-8 digits + dash + check digit (0-9 or K)
  // Some sources omit the dash; in that case it's typically 8 digits + check digit (9 total).
  // Important: avoid matching generic 9-digit numbers like SSNs, so only redact when labeled.
  return text.replace(
    /\b(?:RUN|RUT)[\s:]*([0-9]{7,8}-[0-9K]|[0-9]{8}[0-9K])\b/gi,
    (match: string, run: string) => {
      return match.replace(run, '[REDACTED_CHILEAN_RUN]');
    },
  );
}

/**
 * Redacts Argentine DNI (Documento Nacional de Identidad).
 *
 * Format: 8 digits (e.g., 12345678)
 *
 * @param text - Text to process
 * @returns Text with Argentine DNI redacted
 */
function redactArgentineDNI(text: string): string {
  // Argentine DNI: 8 digits (but we need to be careful not to match phone numbers)
  // Only match if it appears in context that suggests it's a DNI
  // We'll match 8 digits that aren't part of phone numbers or credit cards
  return text.replace(
    /\b(?:DNI|dni)[\s:]*(\d{8})\b/gi,
    (match: string, dni: string) => {
      return match.replace(dni, '[REDACTED_ARGENTINE_DNI]');
    },
  );
}

/**
 * Redacts IPv4 addresses.
 *
 * Format: XXX.XXX.XXX.XXX (e.g., 192.168.1.1)
 *
 * @param text - Text to process
 * @returns Text with IPv4 addresses redacted
 */
function redactIPv4(text: string): string {
  // Dotted quads preceded by "version", "v", "@", "^", "~" or "=" are package
  // versions; digits or dots on either side make it part of a longer number.
  return text.replace(
    /(?<![\d.])(?<!(?:version|ver|v|@|\^|~|=|>|<)\s?)(?!(?:127\.0\.0\.1|0\.0\.0\.0|255\.255\.255\.255)(?![\d.]))(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)(?![\d]|\.\d)/gi,
    '[REDACTED_IPV4]',
  );
}

/**
 * Redacts IPv6 addresses.
 *
 * Format: Various formats (e.g., 2001:0db8:85a3:0000:0000:8a2e:0370:7334)
 *
 * @param text - Text to process
 * @returns Text with IPv6 addresses redacted
 */
function redactIPv6(text: string): string {
  // IPv6: 8 groups of 1-4 hex digits separated by colons
  // Can have :: for zero compression
  // Exclude localhost (::1)
  return text.replace(
    /\b(?!(?:::1|::))(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}\b|\b(?:[0-9a-fA-F]{1,4}:){1,7}::\b|\b::(?:[0-9a-fA-F]{1,4}:){1,7}[0-9a-fA-F]{1,4}\b/g,
    '[REDACTED_IPV6]',
  );
}

/**
 * Redacts MAC addresses.
 *
 * Format: XX:XX:XX:XX:XX:XX or XX-XX-XX-XX-XX-XX (e.g., 00:1B:44:11:3A:B7)
 *
 * @param text - Text to process
 * @returns Text with MAC addresses redacted
 */
function redactMACAddresses(text: string): string {
  // MAC address: 6 groups of 2 hex digits separated by : or -
  return text.replace(
    /\b(?:[0-9A-Fa-f]{2}[:-]){5}(?:[0-9A-Fa-f]{2})\b/g,
    '[REDACTED_MAC_ADDRESS]',
  );
}

/**
 * Redacts passport numbers.
 *
 * Formats vary by country, but common patterns:
 * - US: 9 digits (e.g., 123456789)
 * - UK: 9 digits (e.g., 123456789)
 * - Canada: 2 letters + 6 digits (e.g., AB123456)
 * - EU: 9 alphanumeric characters
 *
 * @param text - Text to process
 * @returns Text with passport numbers redacted
 */
function redactPassportNumbers(text: string): string {
  // Passport patterns:
  // - US/UK: 9 digits
  // - Canada: 2 letters + 6 digits
  // - EU/General: 6-9 alphanumeric characters when prefixed with "passport"
  return text.replace(
    /\b(?:passport|pasaporte)[\s:]*([A-Z0-9]{6,9})\b/gi,
    (match: string, passport: string) => {
      // "passport strategy" is code talk; real numbers contain digits.
      return /\d/.test(passport)
        ? match.replace(passport, '[REDACTED_PASSPORT]')
        : match;
    },
  );
}

/**
 * Redacts driver license numbers.
 *
 * Formats vary by country/state:
 * - US: Varies by state (typically 8-12 alphanumeric)
 * - UK: 16 characters (5 letters + 11 digits)
 * - Canada: Varies by province
 *
 * @param text - Text to process
 * @returns Text with driver license numbers redacted
 */
function redactDriverLicenseNumbers(text: string): string {
  // Driver license: Match when prefixed with common terms
  // Pattern: 8-16 alphanumeric characters
  return text.replace(
    /\b(?:driver\s*license|licencia\s*de\s*conducir|DL|D\.L\.)[\s:]*([A-Z0-9]{8,16})\b/gi,
    (match: string, license: string) => {
      return /\d/.test(license)
        ? match.replace(license, '[REDACTED_DRIVER_LICENSE]')
        : match;
    },
  );
}

/**
 * Redacts physical addresses.
 *
 * Detects common address patterns like:
 * - Street addresses with numbers
 * - ZIP/postal codes
 * - Common address formats
 *
 * @param text - Text to process
 * @returns Text with addresses redacted
 */
function redactAddresses(text: string): string {
  // Address patterns:
  // - US ZIP: 5 digits or 5+4 format (12345 or 12345-6789)
  // - UK postcode: SW1A 1AA format
  // - Canadian postal code: A1A 1A1 format
  // - Street address: Number + street name (when in context)
  let sanitized = text;

  // US ZIP codes: only with a label, after "City, ST", or in ZIP+4 form;
  // any five-digit number would otherwise be eaten (ports, counts, years+).
  sanitized = sanitized
    .replace(
      /\b(zip(?:\s*code)?|postal(?:\s*code)?|c[oó]digo\s+postal|c\.?p\.?)([\s:#-]*)\d{5}(?:-\d{4})?\b/gi,
      '$1$2[REDACTED_ZIP_CODE]',
    )
    .replace(/(,\s*[A-Z]{2}\s+)\d{5}(?:-\d{4})?\b/g, '$1[REDACTED_ZIP_CODE]')
    .replace(/\b\d{5}-\d{4}\b/g, '[REDACTED_ZIP_CODE]');

  // UK postcodes (uppercase only: "e2e 4ab" style tokens are not postcodes)
  sanitized = sanitized.replace(
    /\b[A-Z]{1,2}\d{1,2}[A-Z]?\s?\d[A-Z]{2}\b/g,
    '[REDACTED_POSTCODE]',
  );

  // Canadian postal codes
  sanitized = sanitized.replace(
    /\b[A-Z]\d[A-Z]\s?\d[A-Z]\d\b/g,
    '[REDACTED_POSTAL_CODE]',
  );

  // Street addresses (when prefixed with common terms)
  sanitized = sanitized.replace(
    /\b(?:address|direcci[oó]n|street|calle|avenue|ave)[\s:]*(\d+\s+[A-Za-z\s]+(?:street|st|avenue|ave|road|rd|boulevard|blvd|drive|dr|lane|ln|way|circle|cir))?\b/gi,
    (match: string) => {
      return match.replace(
        /\d+\s+[A-Za-z\s]+(?:street|st|avenue|ave|road|rd|boulevard|blvd|drive|dr|lane|ln|way|circle|cir)/gi,
        '[REDACTED_ADDRESS]',
      );
    },
  );

  return sanitized;
}

/**
 * Redacts dates of birth when in sensitive context.
 *
 * Detects dates that appear to be birth dates (e.g., "DOB: 01/15/1990")
 *
 * @param text - Text to process
 * @returns Text with birth dates redacted
 */
function redactBirthDates(text: string): string {
  // Birth date patterns when prefixed with common terms:
  // - DOB: MM/DD/YYYY or DD/MM/YYYY
  // - Date of birth: various formats
  return text.replace(
    /\b(?:DOB|date\s+of\s+birth|fecha\s+de\s+nacimiento|born)[\s:]*(\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4})\b/gi,
    (match: string, date: string) => {
      return match.replace(date, '[REDACTED_BIRTH_DATE]');
    },
  );
}

/**
 * Counts the number of redactions in a text by comparing before/after.
 *
 * @param original - Original text
 * @param sanitized - Sanitized text
 * @returns Number of redactions made
 */
function countRedactions(original: string, sanitized: string): number {
  // Count occurrences of [REDACTED_*] patterns
  const redactionPattern = /\[REDACTED_[^\]]+\]/g;
  const matches = sanitized.match(redactionPattern);
  return matches ? matches.length : 0;
}

/**
 * Sanitizes a single text by redacting all detected secrets.
 *
 * @param text - Text to sanitize
 * @returns Sanitized text and count of redactions
 *
 * @example
 * ```typescript
 * const result = sanitize('My API key is sk-1234567890abcdef...');
 * // { text: 'My API key is [REDACTED_OPENAI_KEY]', redacted: 1 }
 * ```
 */
export function sanitize(text: string): SanitizeResult {
  if (!text || text.trim().length === 0) {
    return { text, redacted: 0 };
  }

  let sanitized = text;

  // Apply all redaction functions
  // Order matters: more specific patterns first, then general PII
  // PEM first: its body must not be chewed by the opaque-id matchers.
  sanitized = redactPEMKeys(sanitized);
  sanitized = redactAgeSecretKeys(sanitized);
  sanitized = redactOpenAIKeys(sanitized);
  sanitized = redactAnthropicKeys(sanitized);
  sanitized = redactAWSCredentials(sanitized);
  sanitized = redactAtlassianTokens(sanitized);
  sanitized = redactBearerTokens(sanitized);
  sanitized = redactProviderTokens(sanitized);
  sanitized = redactCommandLineSecrets(sanitized);
  sanitized = redactSecretAssignments(sanitized);
  sanitized = redactURLCredentials(sanitized);
  sanitized = redactOpaqueIds(sanitized);
  // PII redaction (specific patterns before broad numeric matchers)
  sanitized = redactEmails(sanitized);
  // IBANs before cards and other numeric rules: their digit groups would
  // otherwise be partially taken by card, phone or SSN matchers.
  sanitized = redactIBANs(sanitized);
  sanitized = redactCreditCards(sanitized);
  // Document numbers (often numeric; must run before SSN/phone)
  sanitized = redactPassportNumbers(sanitized);
  sanitized = redactDriverLicenseNumbers(sanitized);
  // National ID numbers
  sanitized = redactSpanishDNI(sanitized);
  sanitized = redactSpanishNIE(sanitized);
  sanitized = redactMexicanCURP(sanitized);
  sanitized = redactBrazilianCPF(sanitized);
  sanitized = redactUKNINO(sanitized);
  sanitized = redactChileanRUN(sanitized);
  sanitized = redactArgentineDNI(sanitized);
  // Location and personal data
  sanitized = redactAddresses(sanitized);
  sanitized = redactBirthDates(sanitized);
  sanitized = redactNames(sanitized);
  // Broad numeric matchers last (avoid misclassifying other IDs)
  sanitized = redactSSN(sanitized);
  sanitized = redactPhoneNumbers(sanitized);
  // Network identifiers
  sanitized = redactIPv4(sanitized);
  sanitized = redactIPv6(sanitized);
  sanitized = redactMACAddresses(sanitized);

  const redacted = countRedactions(text, sanitized);

  return {
    text: sanitized,
    redacted,
  };
}
