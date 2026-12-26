// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { findMoveNode } from '../findMoveNode/findMoveNode';
import type { MoveNode } from '../MoveNode/MoveNode';
import { movesAfter } from '../movesAfter/movesAfter';
import type { Side } from '../Side/Side';
import { whoseMove } from '../whoseMove/whoseMove';

type AskedMove = { path: string[]; confidence: number };

export function askedMoves(
  player: Side,
  tree: MoveNode[],
  path: string[],
  startFen: string,
): AskedMove[] {
  return path
    .map((_, index) => path.slice(0, index + 1))
    .filter(
      (upTo, index) =>
        whoseMove(player, startFen, index) === 'own' &&
        !hasAlternatives(tree, upTo),
    )
    .map((upTo) => ({
      path: upTo,
      confidence: findMoveNode(tree, upTo)?.confidence ?? 0,
    }));
}

const hasAlternatives = (tree: MoveNode[], path: string[]) =>
  findMoveNode(tree, path) !== undefined &&
  movesAfter(tree, path.slice(0, -1)).length > 1;
