// fallow-ignore-file unused-file -- 3c64798f 2027-01-29 landed ahead of Exercises (c42b3cac), its first consumer.
import type { ChosenMoveTree } from '../../../../../../shared/ChosenMoveTree/ChosenMoveTree';
import { maxConfidence } from '../../../../../../shared/maxConfidence/maxConfidence';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../../../shared/Side/Side';

type Score = { confidence: number; max: number };

export function confidencePercent(
  trees: Pick<ChosenMoveTree, 'side' | 'moves'>[],
): number {
  const total = trees
    .flatMap((tree) => scores(tree.moves, tree.side, 1))
    .reduce(addScores, { confidence: 0, max: 0 });
  if (total.max === 0) return 100;
  return Math.floor((100 * total.confidence) / total.max);
}

const scores = (moves: MoveNode[], side: Side, ply: number): Score[] =>
  moves.flatMap((move) => [
    { confidence: move.confidence ?? 0, max: maxConfidence(ply, side) },
    ...scores(move.children, side, ply + 1),
  ]);

const addScores = (total: Score, score: Score): Score => ({
  confidence: total.confidence + score.confidence,
  max: total.max + score.max,
});
