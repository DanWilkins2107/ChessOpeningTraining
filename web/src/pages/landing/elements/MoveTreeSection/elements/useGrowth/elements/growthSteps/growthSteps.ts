import { EXAMPLE_MOVES } from '../../../../shared/exampleMoves/exampleMoves.constants';
import { isYours } from '../../../../shared/isYours/isYours';

type GrowthStep = {
  /** How many moves are in the tree. */
  movesInTree: number;
  /** The indexes of the moves played on the board, in order. */
  lineIndexes: number[];
  /** How long to wait before the next step. */
  msUntilNextStep: number;
};

const GO_BACK_MS = 1300;
const YOUR_MOVE_MS = 1200;
const THEIR_MOVE_MS = 900;
// The first line grows slowly enough to follow, then the rest pick up.
const FIRST_LINE_LENGTH = 5;
const LATER_PACE = 0.7;

export const growthSteps: GrowthStep[] = EXAMPLE_MOVES.flatMap((move, i) => {
  const pace = i < FIRST_LINE_LENGTH ? 1 : LATER_PACE;
  const added = {
    movesInTree: i + 1,
    lineIndexes: lineTo(i),
    msUntilNextStep: (isYours(move) ? YOUR_MOVE_MS : THEIR_MOVE_MS) * pace,
  };
  if (move.previousMoveIndex === undefined || move.previousMoveIndex === i - 1)
    return [added];
  // Another reply to an earlier move, so the board goes back to that move first.
  return [
    {
      movesInTree: i,
      lineIndexes: lineTo(move.previousMoveIndex),
      msUntilNextStep: GO_BACK_MS,
    },
    added,
  ];
});

function lineTo(index: number): number[] {
  const { previousMoveIndex } = EXAMPLE_MOVES[index];
  return previousMoveIndex === undefined
    ? [index]
    : [...lineTo(previousMoveIndex), index];
}
