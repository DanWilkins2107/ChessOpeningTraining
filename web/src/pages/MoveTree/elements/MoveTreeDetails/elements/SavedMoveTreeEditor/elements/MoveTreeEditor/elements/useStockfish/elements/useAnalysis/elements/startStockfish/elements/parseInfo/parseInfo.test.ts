import { expect, it } from 'vitest';
import { parseInfo } from './parseInfo';

it('reads a line scored in centipawns', () => {
  expect(
    parseInfo(
      'info depth 14 seldepth 18 multipv 2 score cp 20 nodes 111699 nps 237657 hashfull 9 time 470 pv c2c4 e7e5 b1c3',
    ),
  ).toEqual({
    rank: 2,
    depth: 14,
    sideToMoveScore: { centipawns: 20 },
    moves: ['c2c4', 'e7e5', 'b1c3'],
  });
});

it('reads a line that gets mated', () => {
  expect(
    parseInfo(
      'info depth 5 seldepth 4 multipv 1 score mate -2 nodes 90 nps 9000 hashfull 0 time 10 pv g8h8',
    ),
  ).toEqual({
    rank: 1,
    depth: 5,
    sideToMoveScore: { mate: -2 },
    moves: ['g8h8'],
  });
});

it.each([
  'Stockfish 19 Lite WASM by the Stockfish developers (see AUTHORS file)',
  'info string NNUE evaluation using nn-9067e33176e8.nnue',
  'info depth 20 currmove e2e4 currmovenumber 1',
  'info depth 11 seldepth 15 multipv 2 score cp -5 lowerbound nodes 17027 nps 340540 hashfull 0 time 50 pv e8f7',
])('skips "%s"', (message) => {
  expect(parseInfo(message)).toBeNull();
});
