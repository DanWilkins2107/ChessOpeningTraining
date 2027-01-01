import { EXAMPLE_MOVES } from '../../../../../../shared/exampleMoves/exampleMoves.constants';
import { isYours } from '../../../../../../shared/isYours/isYours';
import { lineTo } from '../../shared/lineTo/lineTo';
import {
  GO_BACK_MS,
  THEIR_MOVE_MS,
  YOUR_MOVE_MS,
} from './growingSteps.constants';

export const growingSteps = EXAMPLE_MOVES.flatMap((move, i) => {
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
