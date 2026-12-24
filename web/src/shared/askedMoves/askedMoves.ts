// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { findMoveNode } from '../findMoveNode/findMoveNode';
import type { MoveNode } from '../MoveNode/MoveNode';
import { movesAfter } from '../movesAfter/movesAfter';
import { Side } from '../Side/Side';

type AskedMove = { path: string[]; confidence: number };

// The player's moves along the path, leaving out those with alternatives: nothing says which one is wanted,
// so the split exercises ask for them instead. A move missing from the tree counts as 0.
export function askedMoves(
  player: Side,
  tree: MoveNode[],
  path: string[],
): AskedMove[] {
  const firstIndex = player === Side.White ? 0 : 1;
  return path
    .map((_, index) => path.slice(0, index + 1))
    .filter(
      (upTo, index) => index % 2 === firstIndex && !hasAlternatives(tree, upTo),
    )
    .map((upTo) => ({
      path: upTo,
      confidence: findMoveNode(tree, upTo)?.confidence ?? 0,
    }));
}

const hasAlternatives = (tree: MoveNode[], path: string[]) =>
  findMoveNode(tree, path) !== undefined &&
  movesAfter(tree, path.slice(0, -1)).length > 1;
