import { useState } from 'react';
import { useCreateMoveTree } from '../../../../../../../../../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import type { NewTree } from '../../../../../../../../shared/NewTree/NewTree';

export function useCreateFromLine(
  lineToRemove: string[],
  onRemoveLine: NewTree['onRemoveLine'],
) {
  const [removeLine, setRemoveLine] = useState(false);
  const [removalSaved, setRemovalSaved] = useState<boolean>();
  const [created, setCreated] = useState<{ id: string; name: string }>();
  const creating = useCreateMoveTree(async (tree) => {
    // Saved before offering to go to the new tree, as leaving cancels autosave.
    if (removeLine) setRemovalSaved(await onRemoveLine(lineToRemove));
    setCreated(tree);
  });

  return { ...creating, removeLine, setRemoveLine, removalSaved, created };
}
