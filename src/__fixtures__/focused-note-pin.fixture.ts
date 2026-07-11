import type { NoteRecord } from '../features/focused-note-pin/focused-note-pin.types';

/**
 * Bumped only when the persistence envelope layout changes in a way that
 * would let an old payload decode into a wrong shape. The repo reads this
 * version on hydration and treats anything else as corrupted data.
 */
export const FOCUSED_NOTE_PIN_FIXTURE_VERSION = 1;

/**
 * Stable key used by the persistence adapter and the runtime bridge. Keep
 * this in sync with any plan-level migration work.
 */
export const FOCUSED_NOTE_PIN_STORAGE_KEY =
  'focused-note-pin:records:v1';

export const FOCUSED_NOTE_PIN_FIXTURE_RECORDS: readonly NoteRecord[] = [
  {
    id: 'fnp-001',
    title: 'Q3 planning kickoff',
    body: 'Outline the OKRs, deadlines, and the cross-team sync cadence for the upcoming quarter. Capture parking-lot ideas for later.',
    status: 'active',
    category: 'meeting',
    tags: ['planning', 'quarter', 'okr'],
    pinned: true,
    createdAt: '2026-06-12T09:00:00.000Z',
    updatedAt: '2026-07-09T15:42:00.000Z',
  },
  {
    id: 'fnp-002',
    title: 'Async stand-up template',
    body: 'Yesterday / Today / Blockers · auto-archive after stand-up ends.',
    status: 'active',
    category: 'reference',
    tags: ['template', 'standup'],
    pinned: true,
    createdAt: '2026-06-20T08:15:00.000Z',
    updatedAt: '2026-07-10T08:05:00.000Z',
  },
  {
    id: 'fnp-003',
    title: 'Design tokens follow-up',
    body: 'Confirm the priority mapping for the Stitch design tokens before merging the runtime utility layer.',
    status: 'draft',
    category: 'task',
    tags: ['design', 'tokens'],
    pinned: false,
    createdAt: '2026-07-08T11:30:00.000Z',
    updatedAt: '2026-07-08T11:30:00.000Z',
  },
  {
    id: 'fnp-004',
    title: 'Insight: focus blocks yield shippable diffs',
    body: 'Three uninterrupted 90-minute blocks per day correlated with merged PRs during the last sprint.',
    status: 'active',
    category: 'idea',
    tags: ['insight', 'productivity'],
    pinned: false,
    createdAt: '2026-07-01T13:20:00.000Z',
    updatedAt: '2026-07-09T17:10:00.000Z',
  },
];

export interface FocusedNotePinFixtureEnvelope {
  readonly version: typeof FOCUSED_NOTE_PIN_FIXTURE_VERSION;
  readonly records: readonly NoteRecord[];
}

export const buildFocusedNotePinFixtureEnvelope = (): FocusedNotePinFixtureEnvelope => ({
  version: FOCUSED_NOTE_PIN_FIXTURE_VERSION,
  records: FOCUSED_NOTE_PIN_FIXTURE_RECORDS,
});
