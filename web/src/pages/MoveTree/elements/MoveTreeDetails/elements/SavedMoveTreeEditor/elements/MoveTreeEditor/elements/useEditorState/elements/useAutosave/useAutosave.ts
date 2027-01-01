import { useEffect, useState } from 'react';
import type { SavedMoves } from '../../../../../../shared/SavedMoves/SavedMoves';
import type { SaveLock } from '../../../../shared/SaveLock/SaveLock';
import { createAutosave } from './elements/createAutosave/createAutosave';
import type { Save } from './shared/Save/Save';

export function useAutosave(
  loaded: SavedMoves,
  save: Save,
  fetchVersion: () => Promise<number>,
) {
  const [lock, setLock] = useState<SaveLock>();
  const [{ open, ...actions }] = useState(() =>
    createAutosave(loaded, save, fetchVersion, setLock),
  );

  // A save starting after the editor closes could land after the tree is
  // reopened, making the reopened editor out of date.
  useEffect(() => open(), [open]);

  return { lock, ...actions };
}
