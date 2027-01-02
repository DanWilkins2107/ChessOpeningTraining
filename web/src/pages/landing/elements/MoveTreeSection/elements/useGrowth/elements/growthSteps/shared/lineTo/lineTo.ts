import { EXAMPLE_MOVES } from '../../../../../../shared/exampleMoves/exampleMoves.constants';

export function lineTo(index: number): number[] {
  const { previousMoveIndex } = EXAMPLE_MOVES[index];
  return previousMoveIndex === undefined
    ? [index]
    : [...lineTo(previousMoveIndex), index];
}
