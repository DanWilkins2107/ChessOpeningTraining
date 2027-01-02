import { findMoveNode } from '../findMoveNode/findMoveNode.ts';
import type { MoveNode } from '../MoveNode/MoveNode.ts';
import type { Side } from '../Side/Side.ts';
import { whoseMove } from '../whoseMove/whoseMove.ts';
import { hasAlternatives } from './elements/hasAlternatives/hasAlternatives.ts';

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
