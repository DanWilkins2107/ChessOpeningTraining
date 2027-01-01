import { Chess } from 'chess.ts';
import { expect, it } from 'vitest';
import { START_KEY } from '../../tests-shared/startPosition';
import { positionKey } from './positionKey';

const played = (...sans: string[]) => {
  const chess = new Chess();
  for (const san of sans) chess.move(san);
  return chess;
};

it('drops the move counters from the FEN', () => {
  // Given the starting position

  // When its key is taken
  const key = positionKey(new Chess());

  // Then it holds board, side to move, castling and en passant only
  expect(key).toBe(START_KEY);
});

it('keeps castling rights and the side to move', () => {
  // Given White has moved the king's rook out and back
  const chess = played('Nf3', 'Nf6', 'Rg1', 'Ng8', 'Rh1');

  // When its key is taken
  const key = positionKey(chess);

  // Then White has lost kingside castling and Black is to move
  expect(key).toBe('rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b Qkq -');
});

it('keeps the en passant square when a capture can use it', () => {
  // Given 1. e4 a6 2. e5 d5, where exd6 is legal
  const chess = played('e4', 'a6', 'e5', 'd5');

  // When its key is taken
  const key = positionKey(chess);

  // Then d6 is kept
  expect(key).toBe('rnbqkbnr/1pp1pppp/p7/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6');
});

it('gives transpositions the same key', () => {
  // Given 1. e4 e5 2. Nf3 and 1. Nf3 e5 2. e4, where no en passant is possible
  const direct = played('e4', 'e5', 'Nf3');
  const transposed = played('Nf3', 'e5', 'e4');

  // When both keys are taken
  // Then they match
  expect(positionKey(transposed)).toBe(positionKey(direct));
});

it('ignores move numbers when the same position is reached later', () => {
  // Given knights out and back, reaching the start at move 3
  const chess = played('Nf3', 'Nf6', 'Ng1', 'Ng8');

  // When its key is taken
  // Then it matches the start
  expect(positionKey(chess)).toBe(START_KEY);
});

it('keeps the en passant square when Black can capture', () => {
  // Given 1. a3 d5 2. a4 d4 3. e4, where dxe3 is legal
  const chess = played('a3', 'd5', 'a4', 'd4', 'e4');

  // When its key is taken
  const key = positionKey(chess);

  // Then e3 is kept
  expect(key).toBe('rnbqkbnr/ppp1pppp/8/8/P2pP3/8/1PPP1PPP/RNBQKBNR b KQkq e3');
});

it('drops the en passant square when the capturing pawn is pinned', () => {
  // Given White's e5 pawn, pinned to its king, beside a pawn that just moved to d5
  const chess = new Chess('4r1k1/8/8/3pP3/8/8/8/4K3 w - d6 0 1');

  // When its key is taken
  const key = positionKey(chess);

  // Then d6 is dropped
  expect(key).toBe('4r1k1/8/8/3pP3/8/8/8/4K3 w - -');
});
