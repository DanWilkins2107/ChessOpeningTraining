import { useEffect, useEffectEvent, useState } from 'react';
import type { SaveResult } from '../../../../../../shared/SaveResult/SaveResult';
import { MIN_SAVING_MS } from '../../LeaveDialog.constants';

type SaveStatus = 'saving' | 'failed' | 'conflict';

export function useSaveThenLeave(
  saveNow: () => Promise<SaveResult>,
  onLeave: () => void,
) {
  const [status, setStatus] = useState<SaveStatus>('saving');
  const [attempt, setAttempt] = useState(1);

  // Pressing Back again gives a new onLeave, which mustn't start another save.
  const leave = useEffectEvent(onLeave);

  useEffect(() => {
    let attemptEnded = false;
    const minimumSavingTime = new Promise((done) =>
      setTimeout(done, MIN_SAVING_MS),
    );
    void Promise.all([saveNow(), minimumSavingTime]).then(([result]) => {
      if (attemptEnded) return;
      if (result === 'saved') leave();
      else setStatus(result === 'conflict' ? 'conflict' : 'failed');
    });
    return () => {
      attemptEnded = true;
    };
  }, [saveNow, attempt]);

  const retry = () => {
    setStatus('saving');
    setAttempt(attempt + 1);
  };

  return { status, retry };
}
