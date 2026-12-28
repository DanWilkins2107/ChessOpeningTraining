import { useState } from 'react';
import { useCreateMoveTree } from '../../../../../../../../../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import type { NewTreeDialogControls } from '../../../../../../../../shared/NewTreeDialogControls/NewTreeDialogControls';
import type { SaveResult } from '../../../../../../../../shared/SaveResult/SaveResult';

export function useCreateFromLine(
  lineToRemove: string[],
  onRemoveLine: NewTreeDialogControls['onRemoveLine'],
) {
  const [removeLine, setRemoveLine] = useState(false);
  const [removalResult, setRemovalResult] = useState<SaveResult>();
  const [created, setCreated] = useState<{ id: string; name: string }>();
  const creating = useCreateMoveTree(async (tree) => {
    // Saved before offering to go to the new tree, as leaving cancels autosave.
    if (removeLine) setRemovalResult(await onRemoveLine(lineToRemove));
    setCreated(tree);
  });

  return { ...creating, removeLine, setRemoveLine, removalResult, created };
}
