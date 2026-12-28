import { EXAMPLE_MOVES } from '../../../../shared/exampleMoves/exampleMoves.constants';
import { isYours } from '../../../../shared/isYours/isYours';

type GrowthStep = {
  /** How many moves are in the tree. */
  movesInTree: number;
  /** The indexes of the moves played on the board, in order. */
  lineIndexes: number[];
  /** Whether the whole tree is built. */
  finished: boolean;
  /** How long to wait before the next step. */
  msUntilNextStep: number;
};

const GO_BACK_MS = 350;
const YOUR_MOVE_MS = 400;
const THEIR_MOVE_MS = 300;
const FINISHED_MS = 1500;

const growingSteps: GrowthStep[] = EXAMPLE_MOVES.flatMap((move, i) => {
  const added = {
    movesInTree: i + 1,
    lineIndexes: lineTo(i),
    finished: false,
    msUntilNextStep: isYours(move) ? YOUR_MOVE_MS : THEIR_MOVE_MS,
  };
  if (move.previousMoveIndex === undefined || move.previousMoveIndex === i - 1)
    return [added];
  // Another reply to an earlier move, so the board goes back to that move first.
  return [
    {
      movesInTree: i,
      lineIndexes: lineTo(move.previousMoveIndex),
      finished: false,
      msUntilNextStep: GO_BACK_MS,
    },
    added,
  ];
});

export const growthSteps: GrowthStep[] = [
  ...growingSteps,
  {
    movesInTree: EXAMPLE_MOVES.length,
    lineIndexes: lineTo(EXAMPLE_MOVES.length - 1),
    finished: true,
    msUntilNextStep: FINISHED_MS,
  },
];

function lineTo(index: number): number[] {
  const { previousMoveIndex } = EXAMPLE_MOVES[index];
  return previousMoveIndex === undefined
    ? [index]
    : [...lineTo(previousMoveIndex), index];
}
