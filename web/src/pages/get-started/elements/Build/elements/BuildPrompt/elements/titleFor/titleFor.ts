import type { ReadyMadeMoveTree } from '../../../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import type { useWalkthrough } from '../../../../shared/useWalkthrough/useWalkthrough';
import { reasonFor } from './elements/reasonFor/reasonFor';

type Walkthrough = ReturnType<typeof useWalkthrough>;

export function titleFor(tree: ReadyMadeMoveTree, walkthrough: Walkthrough) {
  const { stage, atSplit, nextMove, linesSoFar, lineCount } = walkthrough;
  return {
    yours: { heading: tree.name, detail: reasonFor(tree, walkthrough) },
    theirs: {
      heading: tree.name,
      detail: atSplit
        ? `What if they play ${nextMove}?`
        : `They play ${nextMove}.`,
    },
    lineAdded: {
      heading: linesSoFar.length === 1 ? 'First line added' : 'Line added',
      detail: `${tree.name} · line ${linesSoFar.length} of ${lineCount}`,
    },
    ready: { heading: 'Your move tree is ready', detail: tree.name },
  }[stage];
}
