import { useBlocker } from 'react-router-dom';
import type { SaveResult } from '../../shared/SaveResult/SaveResult';
import { LeaveDialog } from './elements/LeaveDialog/LeaveDialog';
import { useWarnAndSaveBeforeUnload } from './elements/useWarnAndSaveBeforeUnload/useWarnAndSaveBeforeUnload';

type LeaveGuardProps = {
  isUnsaved: () => boolean;
  saveNow: () => Promise<SaveResult>;
};

export function LeaveGuard({ isUnsaved, saveNow }: LeaveGuardProps) {
  const { state, proceed, reset } = useBlocker(isUnsaved);

  useWarnAndSaveBeforeUnload(isUnsaved, saveNow);

  if (state !== 'blocked') return null;
  return <LeaveDialog saveNow={saveNow} onLeave={proceed} onStay={reset} />;
}
