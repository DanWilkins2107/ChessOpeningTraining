import type { ChosenMoveTree } from '../../shared/ChosenMoveTree/ChosenMoveTree.ts';
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees.ts';
import { combineSide } from './elements/combineSide/combineSide.ts';
import { normaliseStartFen } from '../../shared/normaliseStartFen/normaliseStartFen.ts';
import { Side } from '../../shared/Side/Side.ts';

export const combineMoveTrees = (
  trees: ChosenMoveTree[],
): CombinedMoveTrees[] => {
  const started = trees.map((tree) => ({
    ...tree,
    startFen: normaliseStartFen(tree.startFen),
  }));
  const startFens = [...new Set(started.map((tree) => tree.startFen))];
  return startFens.map((startFen) => {
    const sharing = started.filter((tree) => tree.startFen === startFen);
    return {
      startFen,
      [Side.White]: combineSide(sharing, Side.White),
      [Side.Black]: combineSide(sharing, Side.Black),
    };
  });
};
