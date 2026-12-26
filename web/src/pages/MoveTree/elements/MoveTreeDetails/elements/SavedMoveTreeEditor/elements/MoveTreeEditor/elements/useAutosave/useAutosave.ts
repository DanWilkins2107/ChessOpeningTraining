import type { PostgrestError } from '@supabase/supabase-js';
import { useEffect, useRef } from 'react';
import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';
import { CONFLICT } from '../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';
import type { SavedMoves } from '../../../../shared/SavedMoves/SavedMoves';
import { AUTOSAVE_DELAY_MS } from './useAutosave.constants';

export function useAutosave(
  moves: MoveNode[],
  loadedVersion: number,
  save: (edited: SavedMoves) => Promise<number>,
) {
  const version = useRef(loadedVersion);
  const lastSent = useRef(moves);
  const unconfirmed = useRef<MoveNode[]>(undefined);
  const queued = useRef<() => void>(undefined);
  const saving = useRef(false);
  const refused = useRef(false);

  useEffect(() => {
    queued.current = undefined;
    if (moves === lastSent.current) return;

    const saveVersion = async (edited: MoveNode[]) => {
      unconfirmed.current = edited;
      version.current = await save({ moves: edited, version: version.current });
      unconfirmed.current = undefined;
    };

    const saveInOrder = async () => {
      // These may have been stored without us hearing back. Repeating them gets
      // the current version, so the newer moves don't conflict with them.
      if (unconfirmed.current) await saveVersion(unconfirmed.current);
      await saveVersion(moves);
    };

    const send = () => {
      if (refused.current) return;
      if (saving.current) {
        queued.current = send;
        return;
      }
      lastSent.current = moves;
      saving.current = true;
      void saveInOrder()
        .catch(({ code }: PostgrestError) => {
          refused.current = code === CONFLICT;
          // A code means the database answered, so nothing was stored.
          if (code) unconfirmed.current = undefined;
        })
        .finally(() => {
          saving.current = false;
          const next = queued.current;
          queued.current = undefined;
          next?.();
        });
    };

    const timer = setTimeout(send, AUTOSAVE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [moves, save]);
}
