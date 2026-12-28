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
