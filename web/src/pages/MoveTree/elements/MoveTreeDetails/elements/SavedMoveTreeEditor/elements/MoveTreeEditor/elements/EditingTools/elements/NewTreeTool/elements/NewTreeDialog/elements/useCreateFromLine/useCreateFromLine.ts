import { useState } from 'react';
import { useCreateMoveTree } from '../../../../../../../../../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import type { NewTreeDialogControls } from '../../../../../../../../shared/NewTreeDialogControls/NewTreeDialogControls';
import type { SourceTree } from '../../../../shared/SourceTree/SourceTree';
import { lineRemoval } from '../../shared/lineRemoval/lineRemoval';
import type { NewTreeOptions } from '../../shared/NewTreeOptions/NewTreeOptions';
import type { SaveResult } from '../../../../../../../../shared/SaveResult/SaveResult';

export function useCreateFromLine(
  source: SourceTree,
  onRemoveFromLastMoveOf: NewTreeDialogControls['onRemoveFromLastMoveOf'],
) {
  const [options, setOptions] = useState<NewTreeOptions>({
    includeEarlierMoves: true,
    removeFromExistingTree: false,
  });
  const { linesToFirstRemovedMoves, removedMovesText } = lineRemoval(
    source,
    options.includeEarlierMoves,
  );
  const [removalResult, setRemovalResult] = useState<SaveResult>();
  const [created, setCreated] = useState<{ id: string; name: string }>();
  const creating = useCreateMoveTree(async (tree) => {
    // Saved before offering to go to the new tree, as leaving cancels autosave.
    if (options.removeFromExistingTree && linesToFirstRemovedMoves.length > 0)
      setRemovalResult(await onRemoveFromLastMoveOf(linesToFirstRemovedMoves));
    setCreated(tree);
  });

  return {
    ...creating,
    options,
    setOptions,
    removedMovesText,
    removalResult,
    created,
  };
}
