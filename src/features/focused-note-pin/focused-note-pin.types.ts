/**
 * Shared type definitions for the Focused Note Pin app shell.
 *
 * These shapes are owned by US-001 (app shell, state, persistence) and are
 * imported by every screen-owner story so they can render against a stable
 * surface contract without re-declaring the same fields.
 */

/**
 * The top-level surface that the app shell exposes. Each value maps 1:1 to a
 * generated screen component exported from `src/screens`.
 */
export type SurfaceId =
  | 'SURF_RECORD_OPERATIONS'
  | 'SURF_RECORD_EDITOR'
  | 'SURF_INSIGHTS';

/**
 * Side-panel / drawer identifiers owned by the app shell. Screen-owner stories
 * read the current value via the store but never mutate it directly.
 */
export type PanelId = 'filters' | 'details' | 'tags' | null;

export type NoteStatus = 'active' | 'draft' | 'archived';

export type NoteCategory =
  | 'meeting'
  | 'reference'
  | 'task'
  | 'idea'
  | 'other';

/**
 * Persisted record shape. Read-only at runtime because mutating code paths
 * always create a new array via the reducer, never mutate in place.
 */
export interface NoteRecord {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly status: NoteStatus;
  readonly category: NoteCategory;
  readonly tags: readonly string[];
  readonly pinned: boolean;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export type StorageStatus =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'corrupted'
  | 'error';

export interface AppError {
  readonly code: string;
  readonly message: string;
  readonly recoverable: boolean;
}

export interface FocusedNotePinState {
  readonly activeSurface: SurfaceId;
  readonly activePanel: PanelId;
  readonly selectedRecordId: string | null;
  readonly storageStatus: StorageStatus;
  readonly lastError: AppError | null;
  readonly bootstrapped: boolean;
  readonly records: readonly NoteRecord[];
}

export interface RecordCounts {
  readonly total: number;
  readonly pinned: number;
  readonly active: number;
  readonly draft: number;
  readonly archived: number;
}

export interface FocusedNotePinActions {
  readonly navigate: (surface: SurfaceId) => void;
  readonly setActivePanel: (panel: PanelId) => void;
  readonly selectRecord: (id: string | null) => void;
  readonly recoverStorage: () => void;
}

/**
 * The full state container exposed by `useFocusedNotePinStore`. Screen-owner
 * stories read `state` and dispatch through `actions`; they never talk to the
 * persistence layer directly.
 */
export interface FocusedNotePinStoreValue {
  readonly state: FocusedNotePinState;
  readonly actions: FocusedNotePinActions;
  readonly counts: RecordCounts;
}

export type SurfaceLabel =
  | 'Operations'
  | 'Editor'
  | 'Insights';

export const SURFACE_LABELS: Readonly<Record<SurfaceId, SurfaceLabel>> = {
  SURF_RECORD_OPERATIONS: 'Operations',
  SURF_RECORD_EDITOR: 'Editor',
  SURF_INSIGHTS: 'Insights',
};

export const NAVIGABLE_SURFACES: readonly SurfaceId[] = [
  'SURF_RECORD_OPERATIONS',
  'SURF_RECORD_EDITOR',
  'SURF_INSIGHTS',
];
