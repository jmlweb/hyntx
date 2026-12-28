/**
 * Builds the serializable `Report` from sessions. Pure: all IO (reading logs,
 * history, writing files) happens in the caller.
 */

import {
  type DailyPoint,
  type DataQuality,
  type Episode,
  EpisodeType,
  type ReadStats,
  type Report,
  REPORT_SCHEMA_VERSION,
  type Session,
} from '../types/index.js';
import { listDateKeys, toDateKey } from '../utils/dates.js';
import { plural, stripControlChars } from '../utils/text.js';
import { type ClaudeMdHeadings } from './claude-md.js';
import { detectFriction } from './friction.js';
import { mergeDaily } from './history.js';
import { reviewInsights } from './insight-review.js';
import { generateInsights } from './insights.js';
import {
  computeDailyPoints,
  computeMetrics,
  isAutomatedSession,
  isTrivialSession,
  isTypedTurn,
} from './metrics.js';
import { type AllowedRules } from './permissions.js';
import { sanitize } from './sanitizer.js';

export const MIN_SESSIONS_FOR_FINDINGS = 3;
export const MIN_PROMPTS_FOR_FINDINGS = 10;

export type BuildReportOptions = {
  readonly sessions: readonly Session[];
  readonly stats: ReadStats;
  readonly from: Date;
  readonly to: Date;
  readonly project: string | null;
  readonly history?: readonly DailyPoint[];
  /** The stored history file existed but could not be used. */
  readonly historyUnreadable?: boolean;
  readonly allowedRules?: AllowedRules;
  readonly claudeMdHeadings?: ClaudeMdHeadings;
  readonly version: string;
  readonly now?: Date;
};

/** Keys whose values are identifiers or structured data, not free text. */
const UNSANITIZED_KEYS: ReadonlySet<string> = new Set([
  'claudeCodeVersions',
  'sessionId',
  'id',
  'episodeIds',
  'episodeId',
  'basedOn',
  'date',
  'timestamp',
  'generatedAt',
  'startedAt',
  'endedAt',
  'from',
  'to',
  'version',
  'schemaVersion',
]);

function sanitizeValue(value: unknown, key: string | null): unknown {
  if (typeof value === 'string') {
    return key !== null && UNSANITIZED_KEYS.has(key)
      ? value
      : sanitize(stripControlChars(value)).text;
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeValue(item, key));
  }
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, sanitizeValue(v, k)]),
    );
  }
  return value;
}

/**
 * Final safety net: run every free-text string of the report through the
 * sanitizer, whatever produced it (detectors, insights, LLM engines).
 */
export function sanitizeReport(report: Report): Report {
  return sanitizeValue(report, null) as Report;
}

type DataQualityInput = {
  readonly stats: ReadStats;
  readonly sessions: readonly Session[];
  readonly interactive: readonly Session[];
  readonly typedPrompts: number;
  readonly periodDays: number;
  readonly episodes: readonly Episode[];
  readonly extraNotes: readonly string[];
};

function buildDataQuality({
  stats,
  sessions,
  interactive,
  typedPrompts,
  periodDays,
  episodes,
  extraNotes,
}: DataQualityInput): DataQuality {
  // Findings come from interactive work only, so that is what must be enough.
  const interactivePrompts = interactive
    .flatMap((s) => s.turns)
    .filter(isTypedTurn).length;
  const enoughData =
    interactive.length >= MIN_SESSIONS_FOR_FINDINGS &&
    interactivePrompts >= MIN_PROMPTS_FOR_FINDINGS;
  const automatedSessions = sessions.length - interactive.length;
  const unknownCount = Object.values(stats.unknownRecordTypes).reduce(
    (a, b) => a + b,
    0,
  );
  const trivialSessions = sessions.filter(isTrivialSession).length;
  const notes = [
    ...(enoughData
      ? []
      : [
          `Only ${plural(interactive.length, 'interactive session')} and ${plural(interactivePrompts, 'typed prompt')} in the last ${plural(periodDays, 'day')}; findings need at least ${String(MIN_SESSIONS_FOR_FINDINGS)} sessions and ${String(MIN_PROMPTS_FOR_FINDINGS)} prompts to be reliable.`,
        ]),
    ...(unknownCount > 0
      ? [
          `${plural(unknownCount, 'record')} of unknown type ${unknownCount === 1 ? 'was' : 'were'} skipped (${Object.keys(stats.unknownRecordTypes).join(', ')}); the log format may have changed.`,
        ]
      : []),
    ...(stats.recordsSkipped > 0
      ? [
          `${plural(stats.recordsSkipped, 'malformed line')} ${stats.recordsSkipped === 1 ? 'was' : 'were'} skipped.`,
        ]
      : []),
    ...(stats.filesFailed > 0
      ? [
          `${plural(stats.filesFailed, 'log file')} could not be read and ${stats.filesFailed === 1 ? 'was' : 'were'} skipped (${stats.failedFiles.join('; ')}); numbers may be low.`,
        ]
      : []),
    ...(stats.emptySessions > 0
      ? [
          `${plural(stats.emptySessions, 'session')} with no typed prompt, tool call or reply (for example only /clear or /model) ${stats.emptySessions === 1 ? 'was' : 'were'} left out of the counts.`,
        ]
      : []),
    ...(automatedSessions > 0
      ? [
          `${plural(automatedSessions, 'headless session')} (started by scripts or other tools) ${automatedSessions === 1 ? 'is' : 'are'} in the totals but left out of the friction findings.`,
        ]
      : []),
    ...(trivialSessions > 0
      ? [
          `${plural(trivialSessions, 'session')} had one typed prompt or under a minute of activity; ${trivialSessions === 1 ? 'it is' : 'they are'} in the totals but left out of the session length distributions.`,
        ]
      : []),
    ...extraNotes,
    ...(episodes.some((e) => e.type === EpisodeType.CORRECTION)
      ? [
          'Corrections are detected heuristically from phrasing and are not confirmed without an interpretation step.',
        ]
      : []),
  ];
  return {
    filesRead: stats.filesRead,
    subagentFilesRead: stats.subagentFilesRead,
    recordsRead: stats.recordsRead,
    recordsSkipped: stats.recordsSkipped,
    unknownRecordTypes: stats.unknownRecordTypes,
    duplicateRecords: stats.duplicateRecords,
    orphanToolResults: stats.orphanToolResults,
    claudeCodeVersions: stats.claudeCodeVersions,
    sessionsInPeriod: sessions.length,
    typedPrompts,
    enoughData,
    filesFailed: stats.filesFailed,
    emptySessionsSkipped: stats.emptySessions,
    trivialSessions,
    automatedSessions,
    notes,
  };
}

export function buildReport(options: BuildReportOptions): Report {
  const { sessions, stats, from, to, project } = options;
  const metrics = computeMetrics(sessions);
  // Scripted prompts recur by design and are not the user's workflow.
  const interactive = sessions.filter((s) => !isAutomatedSession(s));
  const { episodes, promptTraits, notes } = detectFriction(interactive);
  const insights = generateInsights({
    metrics,
    episodes,
    ...(options.allowedRules ? { allowedRules: options.allowedRules } : {}),
    ...(options.claudeMdHeadings
      ? { claudeMdHeadings: options.claudeMdHeadings }
      : {}),
  });
  const currentDaily = computeDailyPoints(sessions, episodes);
  // The stored history is global; merging a project-filtered slice into it
  // would mix scopes, so filtered runs only show their own series.
  const daily =
    project === null
      ? mergeDaily(options.history ?? [], currentDaily)
      : currentDaily;
  const periodDays = listDateKeys(from, to).length;

  const report: Report = {
    schemaVersion: REPORT_SCHEMA_VERSION,
    generator: { name: 'hyntx', version: options.version },
    generatedAt: (options.now ?? new Date()).toISOString(),
    period: { from: toDateKey(from), to: toDateKey(to), days: periodDays },
    filters: { project },
    dataQuality: buildDataQuality({
      stats,
      sessions,
      interactive,
      typedPrompts: metrics.overall.typedPrompts,
      periodDays,
      episodes,
      extraNotes: [
        ...notes,
        ...(options.historyUnreadable
          ? [
              'The daily history file could not be read (a copy was kept next to it as .corrupt); trends only cover the logs still on disk.',
            ]
          : []),
      ],
    }),
    metrics,
    daily,
    episodes,
    promptTraits,
    insights,
    insightReviews: reviewInsights(insights, null, episodes),
    interpretation: null,
  };
  return sanitizeReport(report);
}
