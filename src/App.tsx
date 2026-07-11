import { useEffect, useMemo } from 'react';

import {
  FocusedNotePinProvider,
  useFocusedNotePinStore,
} from './features/focused-note-pin/focused-note-pin.store';
import type { SurfaceId } from './features/focused-note-pin/focused-note-pin.types';
import {
  installFocusedNotePinBridge,
  uninstallFocusedNotePinBridge,
} from './test/bridge';
import {
  InsightsFocusedNotePin,
  RecordEditorFocusedNotePin,
  RecordOperationsFocusedNotePin,
} from './screens';

const renderActiveSurface = (surface: SurfaceId): JSX.Element => {
  switch (surface) {
    case 'SURF_RECORD_EDITOR':
      return <RecordEditorFocusedNotePin />;
    case 'SURF_INSIGHTS':
      return <InsightsFocusedNotePin />;
    case 'SURF_RECORD_OPERATIONS':
    default:
      return <RecordOperationsFocusedNotePin />;
  }
};

const FOCUSED_NOTE_PIN_DATA_ATTRIBUTES = {
  surface: 'data-setfarm-surface',
  panel: 'data-setfarm-panel',
  selected: 'data-setfarm-selected-record',
  bootstrapped: 'data-setfarm-bootstrapped',
  storageStatus: 'data-setfarm-storage-status',
  error: 'data-setfarm-last-error',
  recordCount: 'data-setfarm-record-count',
} as const;

const FocusedNotePinSurface = ({
  value,
}: {
  readonly value: ReturnType<typeof useFocusedNotePinStore>;
}) => {
  if (!value.state.bootstrapped) {
    return (
      <div
        data-setfarm-shell-state="loading"
        data-testid="setfarm-app-loading"
        className="flex min-h-screen items-center justify-center bg-surface text-on-surface-variant"
      >
        <span className="font-body-sm text-body-md">Loading workspace…</span>
      </div>
    );
  }
  return renderActiveSurface(value.state.activeSurface);
};

const FocusedNotePinAppShell = () => {
  const value = useFocusedNotePinStore();

  useEffect(() => {
    const bridge = installFocusedNotePinBridge({ value });
    return () => {
      if (bridge.installedAt) {
        uninstallFocusedNotePinBridge();
      }
    };
  }, [value]);

  const errorCode = value.state.lastError?.code ?? '';
  const recordId = value.state.selectedRecordId ?? '';
  const recordCount = value.counts.total;

  const dataAttributeProps = useMemo(
    () => ({
      [FOCUSED_NOTE_PIN_DATA_ATTRIBUTES.surface]: value.state.activeSurface,
      [FOCUSED_NOTE_PIN_DATA_ATTRIBUTES.panel]: value.state.activePanel ?? '',
      [FOCUSED_NOTE_PIN_DATA_ATTRIBUTES.selected]: recordId,
      [FOCUSED_NOTE_PIN_DATA_ATTRIBUTES.bootstrapped]: value.state.bootstrapped
        ? 'true'
        : 'false',
      [FOCUSED_NOTE_PIN_DATA_ATTRIBUTES.storageStatus]:
        value.state.storageStatus,
      [FOCUSED_NOTE_PIN_DATA_ATTRIBUTES.error]: errorCode,
      [FOCUSED_NOTE_PIN_DATA_ATTRIBUTES.recordCount]: String(recordCount),
    }),
    [
      value.state.activeSurface,
      value.state.activePanel,
      recordId,
      value.state.bootstrapped,
      value.state.storageStatus,
      errorCode,
      recordCount,
    ],
  );

  return (
    <div
      data-setfarm-root="focused-note-pin"
      data-testid="setfarm-app-root"
      className="min-h-screen bg-surface text-on-surface font-body-md"
      {...dataAttributeProps}
    >
      <FocusedNotePinSurface value={value} />
    </div>
  );
};

const App = () => (
  <FocusedNotePinProvider>
    <FocusedNotePinAppShell />
  </FocusedNotePinProvider>
);

export default App;
