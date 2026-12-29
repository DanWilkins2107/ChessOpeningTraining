import { askedMoves } from '../askedMoves/askedMoves.ts';
import type { Exercise } from '../Exercise/Exercise.ts';
import type { MoveNode } from '../MoveNode/MoveNode.ts';
import { movesAfter } from '../movesAfter/movesAfter.ts';
import { otherSide } from '../otherSide/otherSide.ts';

export function movesToAsk(
  tree: MoveNode[],
  { type, side, startFen, path }: Exercise,
): ReturnType<typeof askedMoves> {
  if (type === 'line') return askedMoves(side, tree, path, startFen);
  if (type === 'otherColour')
    return askedMoves(otherSide(side), tree, path, startFen);
  return movesAfter(tree, path).map((node) => ({
    path: [...path, node.san],
    confidence: node.confidence ?? 0,
  }));
}
