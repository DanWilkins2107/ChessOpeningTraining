// fallow-ignore-file unused-file -- cbef563b 2027-01-29 split out of the exercise statuses, unused until the training session (aaf71c83).
import { askedMoves } from '../askedMoves/askedMoves';
import type { MoveNode } from '../MoveNode/MoveNode';
import type { Side } from '../Side/Side';

export const ownConfidences = (
  side: Side,
  tree: MoveNode[],
  path: string[],
  startFen: string,
): number[] =>
  askedMoves(side, tree, path, startFen).map((asked) => asked.confidence);
