import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';

export const holds = (moves: MoveNode[], [san, ...rest]: string[]): boolean =>
  san === undefined ||
  moves.some((move) => move.san === san && holds(move.children, rest));
