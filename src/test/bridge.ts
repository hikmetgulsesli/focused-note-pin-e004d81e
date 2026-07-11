import type {
  FocusedNotePinActions,
  FocusedNotePinState,
  RecordCounts,
} from '../features/focused-note-pin/focused-note-pin.types';

/**
 * Shape of the runtime bridge mounted on `window.app` / `globalThis.app`.
 * Acceptance criteria for US-001 require that the bridge expose the active
 * screen/route, selected record, counts, storage status, last error, and
 * active panel whenever those concepts exist.
 */
export interface FocusedNotePinRuntimeBridge {
  readonly appId: 'focused-note-pin';
  readonly state: {
    readonly activeSurface: FocusedNotePinState['activeSurface'];
    readonly activePanel: FocusedNotePinState['activePanel'];
    readonly selectedRecordId: FocusedNotePinState['selectedRecordId'];
    readonly storageStatus: FocusedNotePinState['storageStatus'];
    readonly lastError: FocusedNotePinState['lastError'];
    readonly bootstrapped: FocusedNotePinState['bootstrapped'];
    readonly records: FocusedNotePinState['records'];
  };
  readonly counts: RecordCounts;
  readonly actions: FocusedNotePinActions;
  readonly installedAt: string;
}

declare global {
  // eslint-disable-next-line no-var
  var app: FocusedNotePinRuntimeBridge | undefined;
}

type BridgeGlobal = typeof globalThis & {
  app?: FocusedNotePinRuntimeBridge;
};

const setAppBridge = (value: FocusedNotePinRuntimeBridge | undefined): void => {
  const target = globalThis as BridgeGlobal;
  target.app = value;
  if (typeof window !== 'undefined') {
    (window as unknown as { app?: FocusedNotePinRuntimeBridge }).app = value;
  }
};

export interface InstallFocusedNotePinBridgeInput {
  readonly value: {
    readonly state: FocusedNotePinState;
    readonly counts: RecordCounts;
    readonly actions: FocusedNotePinActions;
  };
}

/**
 * Installs the runtime bridge on `window.app` and `globalThis.app` so tests
 * and observability hooks can introspect the live state container.
 */
export const installFocusedNotePinBridge = (
  input: InstallFocusedNotePinBridgeInput,
): FocusedNotePinRuntimeBridge => {
  const bridge: FocusedNotePinRuntimeBridge = {
    appId: 'focused-note-pin',
    state: {
      activeSurface: input.value.state.activeSurface,
      activePanel: input.value.state.activePanel,
      selectedRecordId: input.value.state.selectedRecordId,
      storageStatus: input.value.state.storageStatus,
      lastError: input.value.state.lastError,
      bootstrapped: input.value.state.bootstrapped,
      records: input.value.state.records,
    },
    counts: input.value.counts,
    actions: input.value.actions,
    installedAt: new Date().toISOString(),
  };
  setAppBridge(bridge);
  return bridge;
};

/**
 * Tears the bridge down. Used by the React effect cleanup so unmounted
 * trees do not leak stale references onto `window.app`.
 */
export const uninstallFocusedNotePinBridge = (): void => {
  setAppBridge(undefined);
};

export const getFocusedNotePinBridge = (): FocusedNotePinRuntimeBridge | undefined => {
  const target = globalThis as BridgeGlobal;
  return target.app;
};
