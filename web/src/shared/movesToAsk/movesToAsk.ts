// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { askedMoves } from '../askedMoves/askedMoves';
import type { Exercise } from '../Exercise/Exercise';
import { findMoveNode } from '../findMoveNode/findMoveNode';
import type { MoveNode } from '../MoveNode/MoveNode';
import { otherSide } from '../otherSide/otherSide';

// Every move the exercise asks for, whatever its confidence. A split's moves are alternatives, in any order.
export function movesToAsk(
  tree: MoveNode[],
  { type, side, path }: Exercise,
): ReturnType<typeof askedMoves> {
  if (type === 'line') return askedMoves(side, tree, path);
  if (type === 'otherColour') return askedMoves(otherSide(side), tree, path);
  const moves =
    path.length === 0 ? tree : (findMoveNode(tree, path)?.children ?? []);
  return moves.map((node) => ({
    path: [...path, node.san],
    confidence: node.confidence ?? 0,
  }));
}
