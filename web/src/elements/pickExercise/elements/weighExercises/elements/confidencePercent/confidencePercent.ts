// fallow-ignore-file unused-file -- 3c64798f 2027-01-29 landed ahead of Exercises (c42b3cac), its first consumer.
import { maxConfidence } from '../../../../../../shared/maxConfidence/maxConfidence';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../../../shared/Side/Side';
import { whoseMove } from '../../../../../../shared/whoseMove/whoseMove';

type SidedTree = { side: Side; startFen: string; moves: MoveNode[] };
type Score = { confidence: number; max: number };

export function confidencePercent(trees: SidedTree[]): number {
  const total = trees
    .flatMap((tree) => scores(tree, 0))
    .reduce(addScores, { confidence: 0, max: 0 });
  if (total.max === 0) return 100;
  return Math.floor((100 * total.confidence) / total.max);
}

const scores = (
  { side, startFen, moves }: SidedTree,
  movesPlayed: number,
): Score[] =>
  moves.flatMap((move) => [
    {
      confidence: move.confidence ?? 0,
      max: maxConfidence(whoseMove(side, startFen, movesPlayed)),
    },
    ...scores({ side, startFen, moves: move.children }, movesPlayed + 1),
  ]);

const addScores = (total: Score, score: Score): Score => ({
  confidence: total.confidence + score.confidence,
  max: total.max + score.max,
});
