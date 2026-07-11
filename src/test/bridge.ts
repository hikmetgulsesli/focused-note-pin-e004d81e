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

/**
 * Module-scoped timestamp for the *first* install of the bridge in this
 * runtime. The bridge is reinstalled on every React state change because
 * `App.tsx` runs the install inside a `useEffect` that depends on the live
 * store value. We must preserve the original installation time across
 * reinstalls so observability hooks can compute a meaningful "uptime" —
 * resetting `installedAt` on every state update would defeat its purpose.
 */
let initialInstallationTime: string | null = null;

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
 *
 * `installedAt` reflects the timestamp of the very first install in the
 * current runtime. Reinstalls (which happen on every state change) reuse
 * that timestamp instead of resetting it.
 */
export const installFocusedNotePinBridge = (
  input: InstallFocusedNotePinBridgeInput,
): FocusedNotePinRuntimeBridge => {
  if (initialInstallationTime === null) {
    initialInstallationTime = new Date().toISOString();
  }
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
    installedAt: initialInstallationTime,
  };
  setAppBridge(bridge);
  return bridge;
};

/**
 * Tears the bridge down. Used by the React effect cleanup so unmounted
 * trees do not leak stale references onto `window.app`. Also resets the
 * initial installation timestamp so the next install starts a fresh uptime
 * window.
 */
export const uninstallFocusedNotePinBridge = (): void => {
  initialInstallationTime = null;
  setAppBridge(undefined);
};

export const getFocusedNotePinBridge = (): FocusedNotePinRuntimeBridge | undefined => {
  const target = globalThis as BridgeGlobal;
  return target.app;
};
