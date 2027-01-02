import { EXAMPLE_MOVES } from '../../../../shared/exampleMoves/exampleMoves.constants';
import { growingSteps } from './elements/growingSteps/growingSteps';
import { FINISHED_MS } from './growthSteps.constants';
import { lineTo } from './shared/lineTo/lineTo';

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

export const growthSteps: GrowthStep[] = [
  ...growingSteps,
  {
    movesInTree: EXAMPLE_MOVES.length,
    lineIndexes: lineTo(EXAMPLE_MOVES.length - 1),
    finished: true,
    msUntilNextStep: FINISHED_MS,
  },
];
