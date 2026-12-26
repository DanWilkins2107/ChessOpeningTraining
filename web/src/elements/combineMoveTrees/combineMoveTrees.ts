// fallow-ignore-file unused-file -- 3c64798f 2027-01-29 landed ahead of Exercises (c42b3cac), its first consumer.
import type { ChosenMoveTree } from '../../shared/ChosenMoveTree/ChosenMoveTree';
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { normaliseStartFen } from '../../shared/normaliseStartFen/normaliseStartFen';
import { Side } from '../../shared/Side/Side';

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
