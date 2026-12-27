import { expect, it } from 'vitest';
import {
  ENDGAMES,
  OPENINGS,
} from '../../src/pages/get-started/shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { moveTreeProblems } from './readyMadeMoveTreesGate';

it('has only legal moves in the ready-made move trees', () => {
  expect([...OPENINGS, ...ENDGAMES].flatMap(moveTreeProblems)).toEqual([]);
});
