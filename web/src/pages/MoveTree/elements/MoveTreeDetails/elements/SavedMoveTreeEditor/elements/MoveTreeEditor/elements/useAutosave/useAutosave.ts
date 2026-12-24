import { useEffect, useRef } from 'react';
import { AUTOSAVE_DELAY_MS } from './useAutosave.constants';

export function useAutosave<T>(value: T, save: (value: T) => Promise<unknown>) {
  const lastSent = useRef(value);
  const saving = useRef(false);
  const queued = useRef<() => void>(undefined);

  useEffect(() => {
    queued.current = undefined;
    if (value === lastSent.current) return;

    const send = () => {
      if (saving.current) {
        queued.current = send;
        return;
      }
      lastSent.current = value;
      saving.current = true;
      void save(value)
        .catch(() => {})
        .finally(() => {
          saving.current = false;
          const next = queued.current;
          queued.current = undefined;
          next?.();
        });
    };

    const timer = setTimeout(send, AUTOSAVE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [value, save]);
}
