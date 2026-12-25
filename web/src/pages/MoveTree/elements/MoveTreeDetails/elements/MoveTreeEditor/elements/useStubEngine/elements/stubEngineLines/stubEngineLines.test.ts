import { Chess } from 'chess.ts';
import { expect, it } from 'vitest';
import { stubEngineLines } from './stubEngineLines';

const WHITE_TO_MOVE = '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1';
const BLACK_TO_MOVE = '4k3/4p3/8/8/8/8/8/4K3 b - - 0 1';
const CHECKMATE = '4R1k1/5ppp/8/8/8/8/8/4K3 b - - 0 1';
const MATE_IN_ONE = '6k1/5ppp/8/8/8/8/8/K3R3 w - - 0 1';

const centipawns = (fen: string) =>
  stubEngineLines(fen, 3).map(({ score }) =>
    'centipawns' in score ? score.centipawns : NaN,
  );

it.each([WHITE_TO_MOVE, BLACK_TO_MOVE])(
  'gives different, legal lines for %s',
  (fen) => {
    const lines = stubEngineLines(fen, 3);

    expect(new Set(lines.map(({ moves }) => moves[0])).size).toBe(3);
    for (const { moves } of lines) {
      const chess = new Chess(fen);
      expect(moves.map((san) => chess.move(san)?.san)).toEqual(moves);
      expect(moves).toHaveLength(12);
    }
  },
);

it('puts the best line for the side to move first', () => {
  const white = centipawns(WHITE_TO_MOVE);
  const black = centipawns(BLACK_TO_MOVE);

  expect(white).toEqual([...white].sort((a, b) => b - a));
  expect(black).toEqual([...black].sort((a, b) => a - b));
});

it('ends a line where the game ends', () => {
  const lines = stubEngineLines(MATE_IN_ONE, 50);

  expect(lines.find(({ moves }) => moves[0] === 'Re8#')?.moves).toEqual([
    'Re8#',
  ]);
});

it('has no lines when the game is over', () => {
  expect(stubEngineLines(CHECKMATE, 3)).toEqual([]);
});
