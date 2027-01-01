import { expect, it } from 'vitest';
import type { EngineScore } from '../../../../shared/EngineScore/EngineScore';
import { toEngineLine } from './toEngineLine';

const WHITE_TO_MOVE = 'r3k3/1P6/8/8/8/8/8/4K2R w K - 0 1';
const BLACK_TO_MOVE = '4k3/4p3/8/8/8/8/8/4K3 b - - 0 1';

const lineOf = (moves: string[], score: EngineScore = { centipawns: 34 }) => ({
  rank: 1,
  depth: 9,
  sideToMoveScore: score,
  moves,
});

it('names the moves, with castling and promotion', () => {
  const line = lineOf(['e1g1', 'a8a1', 'b7b8n']);

  expect(toEngineLine(WHITE_TO_MOVE, line).moves).toEqual([
    'O-O',
    'Ra1',
    'b8=N',
  ]);
});

it('keeps the first 12 moves', () => {
  const shuffle = ['e1e2', 'e8d8', 'e2e1', 'd8e8'];
  const line = lineOf([...shuffle, ...shuffle, ...shuffle, ...shuffle]);

  expect(toEngineLine(WHITE_TO_MOVE, line).moves).toHaveLength(12);
});

it('leaves out a move it cannot read', () => {
  const line = lineOf(['e1e8', 'e1e2']);

  expect(toEngineLine(WHITE_TO_MOVE, line).moves).toEqual(['Ke2']);
});

it("leaves the score alone on white's move", () => {
  const { score } = toEngineLine(WHITE_TO_MOVE, lineOf(['e1e2']));

  expect(score).toEqual({ centipawns: 34 });
});

it.each([
  [{ centipawns: 34 }, { centipawns: -34 }],
  [{ centipawns: 0 }, { centipawns: 0 }],
  [{ mate: -2 }, { mate: 2 }],
])("turns %o round to white's side on black's move", (score, whites) => {
  const line = lineOf(['e7e5'], score);

  expect(toEngineLine(BLACK_TO_MOVE, line).score).toEqual(whites);
});
