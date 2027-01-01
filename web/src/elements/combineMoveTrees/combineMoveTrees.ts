import type { ChosenMoveTree } from '../../shared/ChosenMoveTree/ChosenMoveTree.ts';
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees.ts';
import type { MoveNode } from '../../shared/MoveNode/MoveNode.ts';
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

const combineSide = (trees: ChosenMoveTree[], side: Side): MoveNode[] =>
  combineMoves(
    trees.filter((tree) => tree.side === side).map((tree) => tree.moves),
  );

function combineMoves(movesList: MoveNode[][]): MoveNode[] {
  const sans = new Set(movesList.flat().map((move) => move.san));
  return [...sans].map((san) => {
    const holding = movesList.flatMap((moves) =>
      moves.filter((move) => move.san === san),
    );
    return {
      san,
      children: combineMoves(holding.map((move) => move.children)),
    };
  });
}
