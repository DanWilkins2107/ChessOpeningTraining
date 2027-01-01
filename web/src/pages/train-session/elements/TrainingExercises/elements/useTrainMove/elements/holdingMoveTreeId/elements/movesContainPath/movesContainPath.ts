import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';

export const movesContainPath = (
  moves: MoveNode[],
  [san, ...rest]: string[],
): boolean =>
  san === undefined ||
  moves.some(
    (move) => move.san === san && movesContainPath(move.children, rest),
  );
