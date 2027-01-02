import { useEffect } from 'react';
import type { SaveResult } from '../../../../shared/SaveResult/SaveResult';

export function useWarnAndSaveBeforeUnload(
  isUnsaved: () => boolean,
  saveNow: () => Promise<SaveResult>,
) {
  useEffect(() => {
    const warnAndSave = (event: BeforeUnloadEvent) => {
      if (!isUnsaved()) return;
      event.preventDefault();
      // Often saved by the time the browser's own question is answered.
      void saveNow();
    };
    window.addEventListener('beforeunload', warnAndSave);
    return () => window.removeEventListener('beforeunload', warnAndSave);
  }, [isUnsaved, saveNow]);
}
