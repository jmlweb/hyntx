import { afterEach, describe, expect, it, vi } from 'vitest';

import { InterpretationEngine } from '../types/index.js';
import { interpretReport } from './index.js';
import { fixtureReport } from './test-fixtures.js';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('interpretReport', () => {
  it('keeps the deterministic report and adds a fixable note when the engine is unavailable', async () => {
    const original = process.env['OLLAMA_HOST'];
    process.env['OLLAMA_HOST'] = '127.0.0.1:1';
    try {
      const report = fixtureReport();
      const result = await interpretReport(report, {
        engine: InterpretationEngine.OLLAMA,
      });
      expect(result.interpretation).toBeNull();
      expect(result.insights).toEqual(report.insights);
      const added = result.dataQuality.notes.slice(
        report.dataQuality.notes.length,
      );
      expect(added).toHaveLength(1);
      expect(added[0]).toContain('ollama');
      expect(added[0]).toContain('--no-llm');
    } finally {
      if (original === undefined) {
        delete process.env['OLLAMA_HOST'];
      } else {
        process.env['OLLAMA_HOST'] = original;
      }
    }
  });

  it.each([
    'http://admin:hunter2secret@127.0.0.1:1',
    'admin:hunter2secret@127.0.0.1:1',
    'http://hunter2secret@127.0.0.1:1',
    // An unescaped slash ends the authority, so URL-based redaction misses it.
    'http://admin:x/hunter2secret@127.0.0.1:1',
  ])('keeps OLLAMA_HOST credentials out of the report: %s', async (host) => {
    vi.stubEnv('OLLAMA_HOST', host);
    const result = await interpretReport(fixtureReport(), {
      engine: InterpretationEngine.OLLAMA,
    });
    expect(JSON.stringify(result)).not.toContain('hunter2secret');
    expect(result.dataQuality.notes.at(-1)).toContain(
      'not reachable at http://127.0.0.1:1 ',
    );
  });

  it('sanitizes what a failing engine reports, even when it is cut short', async () => {
    const token = `ghp_${'a1B2'.repeat(9)}`;
    const respondWith = (body: string): void => {
      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValue(new Response(body, { status: 500 })),
      );
    };
    const failureNote = async (): Promise<string | undefined> => {
      const result = await interpretReport(fixtureReport(), {
        engine: InterpretationEngine.OLLAMA,
      });
      return result.dataQuality.notes.at(-1);
    };

    respondWith(`denied for ${token}`);
    expect(await failureNote()).toContain('[REDACTED_GITHUB_TOKEN]');

    // The token straddles the 200-character limit of the quoted body.
    respondWith(`${'- '.repeat(90)}${token}`);
    expect(await failureNote()).not.toContain('ghp_');
  });

  it('notes when there is nothing to interpret', async () => {
    const report = { ...fixtureReport(), episodes: [], insights: [] };
    const result = await interpretReport(report, {
      engine: InterpretationEngine.CLAUDE,
    });
    expect(result.dataQuality.notes.at(-1)).toContain('Nothing to interpret');
  });
});
