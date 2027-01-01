import type { MoveNode } from '../../../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';

export const countMoves = (moves: MoveNode[]): number =>
  moves.reduce((total, move) => total + 1 + countMoves(move.children), 0);
