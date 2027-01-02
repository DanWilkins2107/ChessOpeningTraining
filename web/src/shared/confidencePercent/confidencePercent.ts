import { addScores } from './elements/addScores/addScores';
import { scores } from './elements/scores/scores';
import type { SidedTree } from './shared/SidedTree/SidedTree';

export function confidencePercent(trees: SidedTree[]): number {
  const total = trees
    .flatMap((tree) => scores(tree, 0))
    .reduce(addScores, { confidence: 0, max: 0 });
  if (total.max === 0) return 100;
  return Math.floor((100 * total.confidence) / total.max);
}
