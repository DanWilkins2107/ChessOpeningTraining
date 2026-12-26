import { useEffect } from 'react';
import { useBlocker } from 'react-router-dom';
import type { SaveResult } from '../../shared/SaveResult/SaveResult';
import { LeaveDialog } from './elements/LeaveDialog/LeaveDialog';

type LeaveGuardProps = {
  isUnsaved: () => boolean;
  saveNow: () => Promise<SaveResult>;
};

export function LeaveGuard({ isUnsaved, saveNow }: LeaveGuardProps) {
  const { state, proceed, reset } = useBlocker(isUnsaved);

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (!isUnsaved()) return;
      event.preventDefault();
      // Often saved by the time the browser's own question is answered.
      void saveNow();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [isUnsaved, saveNow]);

  if (state !== 'blocked') return null;
  return <LeaveDialog saveNow={saveNow} onLeave={proceed} onStay={reset} />;
}
