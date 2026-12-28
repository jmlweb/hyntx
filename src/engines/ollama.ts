/**
 * Ollama interpretation engine (opt-in, fully local): plain `fetch` against
 * the Ollama HTTP API with schema-constrained JSON output.
 */

import {
  type Interpretation,
  type InterpretOptions,
  type Report,
} from '../types/index.js';
import { excerpt } from '../utils/text.js';
import {
  buildUserPrompt,
  EngineOutputError,
  EngineUnavailableError,
  OLLAMA_BUDGET,
  parseJsonObject,
  RESPONSE_SCHEMA,
  selectEvidence,
  SYSTEM_PROMPT,
  validateAnswer,
} from './shared.js';

export const DEFAULT_OLLAMA_MODEL = 'gemma4:e4b';
export const OLLAMA_TIMEOUT_MS = 240_000;
const DEFAULT_HOST = 'http://localhost:11434';
/** Ollama's default context (4096) would silently truncate the evidence. */
const CONTEXT_TOKENS = 8192;

export type FetchFn = typeof fetch;

export function resolveOllamaHost(value: string | undefined): string {
  const raw = value?.trim();
  if (!raw) {
    return DEFAULT_HOST;
  }
  const withScheme = /^https?:\/\//.test(raw) ? raw : `http://${raw}`;
  return withScheme.replace(/\/+$/, '').replace('//0.0.0.0', '//localhost');
}

/**
 * The host as shown to the user, without its userinfo. Cuts at the last "@"
 * instead of parsing the URL: a password with an unescaped "/" or "#" makes
 * the URL invalid, and it must not be shown then either.
 */
export function displayOllamaHost(host: string): string {
  return host.replace(/^(https?:\/\/).*@/s, '$1');
}

export async function interpretWithOllama(
  report: Report,
  options: InterpretOptions,
  fetchFn: FetchFn = fetch,
): Promise<Interpretation | null> {
  const evidence = selectEvidence(report, OLLAMA_BUDGET);
  if (evidence.episodes.length === 0 && evidence.insights.length === 0) {
    return null;
  }
  const host = resolveOllamaHost(process.env['OLLAMA_HOST']);
  const model = options.model ?? DEFAULT_OLLAMA_MODEL;
  const timeout = AbortSignal.timeout(OLLAMA_TIMEOUT_MS);
  const signal = options.signal
    ? AbortSignal.any([options.signal, timeout])
    : timeout;

  let response: Response;
  try {
    response = await fetchFn(`${host}/api/chat`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      signal,
      body: JSON.stringify({
        model,
        stream: false,
        format: RESPONSE_SCHEMA,
        options: { temperature: 0.1, num_ctx: CONTEXT_TOKENS },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: buildUserPrompt(evidence) },
        ],
      }),
    });
  } catch (error) {
    if (timeout.aborted) {
      throw new EngineOutputError(
        `Ollama did not answer within ${String(OLLAMA_TIMEOUT_MS / 1000)}s`,
      );
    }
    if (options.signal?.aborted) {
      throw new EngineOutputError('interpretation was cancelled');
    }
    const shownHost = displayOllamaHost(host);
    // fetch repeats the full URL when it rejects it.
    const reason =
      error instanceof Error
        ? error.message.replaceAll(host, shownHost)
        : 'network error';
    throw new EngineUnavailableError(
      `Ollama is not reachable at ${shownHost} (${reason}). Start it with \`ollama serve\`, set OLLAMA_HOST, use --engine claude, or pass --no-llm.`,
    );
  }

  if (!response.ok) {
    const body = excerpt(await response.text().catch(() => ''));
    if (response.status === 404) {
      throw new EngineUnavailableError(
        `Ollama model "${model}" is not installed. Run \`ollama pull ${model}\`, pick another with --model, or pass --no-llm.`,
      );
    }
    throw new EngineOutputError(
      `Ollama returned HTTP ${String(response.status)}${body ? `: ${body}` : ''}`,
    );
  }

  const envelope: unknown = await response.json().catch(() => null);
  const content =
    typeof envelope === 'object' && envelope !== null
      ? (envelope as { message?: { content?: unknown } }).message?.content
      : undefined;
  if (typeof content !== 'string') {
    throw new EngineOutputError('Ollama returned no message content');
  }
  const answer = validateAnswer(parseJsonObject(content), evidence);
  return {
    engine: 'ollama',
    model,
    generatedAt: new Date().toISOString(),
    ...answer,
  };
}
