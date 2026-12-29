import { askedMoves } from '../askedMoves/askedMoves.ts';
import type { MoveNode } from '../MoveNode/MoveNode.ts';
import { otherSide } from '../otherSide/otherSide.ts';
import type { Side } from '../Side/Side.ts';

export const quizzedConfidences = (
  side: Side,
  tree: MoveNode[],
  path: string[],
  startFen: string,
): number[] =>
  askedMoves(otherSide(side), tree, path, startFen).map(
    (asked) => asked.confidence,
  );
