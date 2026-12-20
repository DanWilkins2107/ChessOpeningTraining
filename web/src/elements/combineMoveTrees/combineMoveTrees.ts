// fallow-ignore-file unused-file -- 3c64798f 2027-01-29 landed ahead of Exercises (c42b3cac), its first consumer.
import type { ChosenMoveTree } from '../ChosenMoveTree/ChosenMoveTree';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { Side } from '../../shared/Side/Side';

export const combineMoveTrees = (
  trees: ChosenMoveTree[],
): Record<Side, MoveNode[]> => ({
  [Side.White]: combineSide(trees, Side.White),
  [Side.Black]: combineSide(trees, Side.Black),
});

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
      confidence: Math.min(...holding.map((move) => move.confidence ?? 0)),
      children: combineMoves(holding.map((move) => move.children)),
    };
  });
}
