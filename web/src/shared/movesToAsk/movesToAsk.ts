// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { askedMoves } from '../askedMoves/askedMoves';
import type { Exercise } from '../Exercise/Exercise';
import type { MoveNode } from '../MoveNode/MoveNode';
import { movesAfter } from '../movesAfter/movesAfter';
import { otherSide } from '../otherSide/otherSide';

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
