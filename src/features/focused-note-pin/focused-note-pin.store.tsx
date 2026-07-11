import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import {
  loadRecords,
  persistRecords,
  type RepoLoadResult,
} from './focused-note-pin.repo';
import type {
  AppError,
  FocusedNotePinActions,
  FocusedNotePinState,
  FocusedNotePinStoreValue,
  NoteRecord,
  PanelId,
  RecordCounts,
  SurfaceId,
} from './focused-note-pin.types';

/**
 * Initial state: storage is idle, the app has not yet booted, and the record
 * list is empty. The bootstrap effect issued by `FocusedNotePinProvider`
 * replaces this with a real value once the persistence layer has been read.
 */
const INITIAL_STATE: FocusedNotePinState = {
  activeSurface: 'SURF_RECORD_OPERATIONS',
  activePanel: null,
  selectedRecordId: null,
  storageStatus: 'idle',
  lastError: null,
  bootstrapped: false,
  records: [],
};

type Action =
  | { type: 'BOOTSTRAP_START' }
  | {
      type: 'BOOTSTRAP_OK';
      payload: { records: readonly NoteRecord[] };
    }
  | {
      type: 'BOOTSTRAP_CORRUPTED';
      payload: { error: AppError; fallback: readonly NoteRecord[] };
    }
  | { type: 'BOOTSTRAP_ERROR'; payload: { error: AppError } }
  | { type: 'PERSIST_ERROR'; payload: { error: AppError } }
  | { type: 'NAVIGATE'; payload: { surface: SurfaceId } }
  | { type: 'SET_ACTIVE_PANEL'; payload: { panel: PanelId } }
  | { type: 'SELECT_RECORD'; payload: { id: string | null } }
  | { type: 'CLEAR_ERROR' };

const reducer = (
  state: FocusedNotePinState,
  action: Action,
): FocusedNotePinState => {
  switch (action.type) {
    case 'BOOTSTRAP_START':
      return {
        ...state,
        storageStatus: 'loading',
        lastError: null,
      };
    case 'BOOTSTRAP_OK':
      return {
        ...state,
        storageStatus: 'ready',
        bootstrapped: true,
        lastError: null,
        records: action.payload.records,
      };
    case 'BOOTSTRAP_CORRUPTED':
      return {
        ...state,
        storageStatus: 'corrupted',
        bootstrapped: true,
        lastError: action.payload.error,
        records: action.payload.fallback,
      };
    case 'BOOTSTRAP_ERROR':
      return {
        ...state,
        storageStatus: 'error',
        bootstrapped: true,
        lastError: action.payload.error,
      };
    case 'PERSIST_ERROR':
      // Persisting the current record list failed (for example a
      // QuotaExceededError). The in-memory state is still authoritative, so
      // we keep `storageStatus` as `ready` and only surface the error so the
      // UI / bridge can show a warning.
      return {
        ...state,
        lastError: action.payload.error,
      };
    case 'NAVIGATE':
      if (state.activeSurface === action.payload.surface) return state;
      return {
        ...state,
        activeSurface: action.payload.surface,
        activePanel: null,
      };
    case 'SET_ACTIVE_PANEL':
      return { ...state, activePanel: action.payload.panel };
    case 'SELECT_RECORD':
      return { ...state, selectedRecordId: action.payload.id };
    case 'CLEAR_ERROR':
      return { ...state, lastError: null };
    default:
      return state;
  }
};

const computeCounts = (
  records: readonly NoteRecord[],
): RecordCounts => {
  let total = 0;
  let pinned = 0;
  let active = 0;
  let draft = 0;
  let archived = 0;
  for (const record of records) {
    total += 1;
    if (record.pinned) pinned += 1;
    if (record.status === 'active') active += 1;
    else if (record.status === 'draft') draft += 1;
    else if (record.status === 'archived') archived += 1;
  }
  return { total, pinned, active, draft, archived };
};

const resultToAction = (result: RepoLoadResult): Action => {
  if (result.status === 'ready') {
    return {
      type: 'BOOTSTRAP_OK',
      payload: { records: result.records },
    };
  }
  if (result.status === 'corrupted' && result.error) {
    return {
      type: 'BOOTSTRAP_CORRUPTED',
      payload: { error: result.error, fallback: result.records },
    };
  }
  return {
    type: 'BOOTSTRAP_OK',
    payload: { records: result.records },
  };
};

interface FocusedNotePinContextValue {
  readonly value: FocusedNotePinStoreValue;
}

const FocusedNotePinContext = createContext<FocusedNotePinContextValue | null>(
  null,
);

export interface FocusedNotePinProviderProps {
  readonly children: ReactNode;
  /**
   * Optional override used by tests to swap the persistence adapter. The
   * default reads from `globalThis.localStorage`.
   */
  readonly load?: () => RepoLoadResult;
  readonly persist?: (
    records: readonly NoteRecord[],
  ) => { ok: boolean; error: AppError | null };
}

export const FocusedNotePinProvider = ({
  children,
  load = loadRecords,
  persist = persistRecords,
}: FocusedNotePinProviderProps) => {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  useEffect(() => {
    dispatch({ type: 'BOOTSTRAP_START' });
    try {
      const result = load();
      dispatch(resultToAction(result));
    } catch (err) {
      const error: AppError = {
        code: 'STORAGE_BOOTSTRAP_FAILED',
        message: err instanceof Error ? err.message : String(err),
        recoverable: true,
      };
      dispatch({ type: 'BOOTSTRAP_ERROR', payload: { error } });
    }
  }, [load]);

  const navigate = useCallback((surface: SurfaceId) => {
    dispatch({ type: 'NAVIGATE', payload: { surface } });
  }, []);

  const setActivePanel = useCallback((panel: PanelId) => {
    dispatch({ type: 'SET_ACTIVE_PANEL', payload: { panel } });
  }, []);

  const selectRecord = useCallback((id: string | null) => {
    dispatch({ type: 'SELECT_RECORD', payload: { id } });
  }, []);

  const recoverStorage = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
    dispatch({ type: 'BOOTSTRAP_START' });
    try {
      // Re-running `load()` alone on a corrupted envelope would just read
      // the same corrupted bytes back and re-emit the `corrupted` status,
      // pinning the app in a non-persistent state. Overwrite the corrupted
      // storage with the current valid fallback (or an empty record list) so
      // the subsequent load transitions cleanly to `ready`.
      const writeResult = persist(state.records);
      if (writeResult.ok) {
        const result = load();
        dispatch(resultToAction(result));
      } else {
        const error: AppError = writeResult.error ?? {
          code: 'STORAGE_RECOVERY_FAILED',
          message: 'Failed to write recovery records to storage.',
          recoverable: true,
        };
        dispatch({ type: 'BOOTSTRAP_ERROR', payload: { error } });
      }
    } catch (err) {
      const error: AppError = {
        code: 'STORAGE_RECOVERY_FAILED',
        message: err instanceof Error ? err.message : String(err),
        recoverable: true,
      };
      dispatch({ type: 'BOOTSTRAP_ERROR', payload: { error } });
    }
  }, [load, persist, state.records]);

  useEffect(() => {
    if (state.storageStatus !== 'ready') return;
    // Surface persistence failures (QuotaExceededError, private mode, etc.)
    // instead of silently dropping them. The in-memory state stays
    // authoritative; the store only records the error so the UI / bridge
    // can warn the user.
    const writeResult = persist(state.records);
    if (!writeResult.ok && writeResult.error) {
      dispatch({ type: 'PERSIST_ERROR', payload: { error: writeResult.error } });
    }
  }, [state.records, state.storageStatus, persist]);

  const counts = useMemo(
    () => computeCounts(state.records),
    [state.records],
  );

  const actions = useMemo<FocusedNotePinActions>(
    () => ({ navigate, setActivePanel, selectRecord, recoverStorage }),
    [navigate, setActivePanel, selectRecord, recoverStorage],
  );

  const value = useMemo<FocusedNotePinStoreValue>(
    () => ({ state, actions, counts }),
    [state, actions, counts],
  );

  return (
    <FocusedNotePinContext.Provider value={{ value }}>
      {children}
    </FocusedNotePinContext.Provider>
  );
};

export const useFocusedNotePinStore = (): FocusedNotePinStoreValue => {
  const context = useContext(FocusedNotePinContext);
  if (!context) {
    throw new Error(
      'useFocusedNotePinStore must be used inside a <FocusedNotePinProvider />.',
    );
  }
  return context.value;
};

/**
 * Hook that returns a stable, reducer-stable selector for the bits of state
 * a consumer cares about. Useful so screen-owner stories can avoid
 * re-rendering on unrelated state slices.
 */
export const useFocusedNotePinStateSlice = <T,>(
  selector: (value: FocusedNotePinStoreValue) => T,
): T => {
  const value = useFocusedNotePinStore();
  return useMemo(() => selector(value), [value, selector]);
};

export type { Action as FocusedNotePinStoreAction };
