import {
  buildFocusedNotePinFixtureEnvelope,
  FOCUSED_NOTE_PIN_FIXTURE_RECORDS,
  FOCUSED_NOTE_PIN_FIXTURE_VERSION,
  FOCUSED_NOTE_PIN_STORAGE_KEY,
} from '../../__fixtures__/focused-note-pin.fixture';
import type {
  AppError,
  NoteCategory,
  NoteRecord,
  NoteStatus,
} from './focused-note-pin.types';

/**
 * Closed union values mirrored from `focused-note-pin.types`. Kept here
 * rather than imported as the type so we can use them in runtime validation
 * without `Record<...>` type juggling.
 */
const ALLOWED_NOTE_STATUSES: readonly NoteStatus[] = [
  'active',
  'draft',
  'archived',
];

const ALLOWED_NOTE_CATEGORIES: readonly NoteCategory[] = [
  'meeting',
  'reference',
  'task',
  'idea',
  'other',
];

/**
 * Status returned by `loadRecords`. `missing` means we never persisted
 * anything yet, `corrupted` means we read something that does not match the
 * current envelope version, and `ready` means we read a valid envelope.
 */
export type RepoLoadStatus = 'ready' | 'corrupted' | 'missing';

export interface RepoLoadResult {
  readonly status: RepoLoadStatus;
  readonly records: readonly NoteRecord[];
  readonly error: AppError | null;
}

export interface RepoWriteResult {
  readonly ok: boolean;
  readonly error: AppError | null;
}

const isRecordArray = (value: unknown): value is readonly NoteRecord[] => {
  if (!Array.isArray(value)) return false;
  return value.every((entry) => {
    if (!entry || typeof entry !== 'object') return false;
    const candidate = entry as Record<string, unknown>;
    return (
      typeof candidate.id === 'string' &&
      typeof candidate.title === 'string' &&
      typeof candidate.body === 'string' &&
      typeof candidate.status === 'string' &&
      ALLOWED_NOTE_STATUSES.includes(candidate.status as NoteStatus) &&
      typeof candidate.category === 'string' &&
      ALLOWED_NOTE_CATEGORIES.includes(
        candidate.category as NoteCategory,
      ) &&
      Array.isArray(candidate.tags) &&
      candidate.tags.every((tag) => typeof tag === 'string') &&
      typeof candidate.pinned === 'boolean' &&
      typeof candidate.createdAt === 'string' &&
      typeof candidate.updatedAt === 'string'
    );
  });
};

const isEnvelope = (
  value: unknown,
): value is ReturnType<typeof buildFocusedNotePinFixtureEnvelope> => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    candidate.version === FOCUSED_NOTE_PIN_FIXTURE_VERSION &&
    isRecordArray(candidate.records)
  );
};

const parseError = (
  code: string,
  err: unknown,
): AppError => ({
  code,
  message: err instanceof Error ? err.message : String(err),
  recoverable: true,
});

export const loadRecords = (): RepoLoadResult => {
  const storage = globalThis.localStorage;
  if (!storage) {
    return {
      status: 'missing',
      records: FOCUSED_NOTE_PIN_FIXTURE_RECORDS,
      error: null,
    };
  }

  let raw: string | null;
  try {
    raw = storage.getItem(FOCUSED_NOTE_PIN_STORAGE_KEY);
  } catch (err) {
    return {
      status: 'corrupted',
      records: FOCUSED_NOTE_PIN_FIXTURE_RECORDS,
      error: parseError('STORAGE_READ_FAILED', err),
    };
  }

  if (raw === null || raw === '') {
    return {
      status: 'missing',
      records: FOCUSED_NOTE_PIN_FIXTURE_RECORDS,
      error: null,
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    return {
      status: 'corrupted',
      records: FOCUSED_NOTE_PIN_FIXTURE_RECORDS,
      error: parseError('STORAGE_PARSE_FAILED', err),
    };
  }

  if (!isEnvelope(parsed)) {
    return {
      status: 'corrupted',
      records: FOCUSED_NOTE_PIN_FIXTURE_RECORDS,
      error: {
        code: 'STORAGE_VERSION_MISMATCH',
        message:
          'Persisted envelope does not match the current Focused Note Pin schema version.',
        recoverable: true,
      },
    };
  }

  return {
    status: 'ready',
    records: parsed.records,
    error: null,
  };
};

export const persistRecords = (
  records: readonly NoteRecord[],
): RepoWriteResult => {
  const storage = globalThis.localStorage;
  if (!storage) {
    return {
      ok: false,
      error: {
        code: 'STORAGE_UNAVAILABLE',
        message: 'localStorage is unavailable in the current runtime.',
        recoverable: false,
      },
    };
  }

  try {
    const envelope = {
      version: FOCUSED_NOTE_PIN_FIXTURE_VERSION,
      records,
    };
    storage.setItem(FOCUSED_NOTE_PIN_STORAGE_KEY, JSON.stringify(envelope));
    return { ok: true, error: null };
  } catch (err) {
    return {
      ok: false,
      error: parseError('STORAGE_WRITE_FAILED', err),
    };
  }
};

export const clearPersistedRecords = (): void => {
  const storage = globalThis.localStorage;
  if (!storage) return;
  try {
    storage.removeItem(FOCUSED_NOTE_PIN_STORAGE_KEY);
  } catch {
    // Persistence clear is best-effort; the store reports the error if a
    // follow-up read still fails.
  }
};

/**
 * Exposed for tests that want to seed localStorage with an invalid envelope
 * without going through the public mutation path. Production code does not
 * call this; the reducer relies on `loadRecords`/`persistRecords` only.
 */
export const __testWriteRawEnvelope = (
  raw: string,
  key: string = FOCUSED_NOTE_PIN_STORAGE_KEY,
): void => {
  const storage = globalThis.localStorage;
  if (!storage) return;
  storage.setItem(key, raw);
};
