import { Chess } from 'chess.ts';
import { expect, it } from 'vitest';
import { move } from '../../tests-shared/moveNode';
import { keyMoveTree, positionKey } from './positionKey';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';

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
  expect(key).toBe(START);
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
  expect(positionKey(chess)).toBe(START);
});

it('keys each move by the position it is played from', () => {
  // Given 1. e4 e5 with a 1. d4 sideline
  const tree = [move('e4', move('e5')), move('d4')];

  // When the tree is keyed
  const keyed = keyMoveTree(tree);

  // Then e4 and d4 share the start, and e5 is keyed after 1. e4
  expect(keyed).toEqual([
    {
      san: 'e4',
      position: START,
      children: [
        {
          san: 'e5',
          position: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -',
          children: [],
        },
      ],
    },
    { san: 'd4', position: START, children: [] },
  ]);
});

it('keys an empty tree as empty', () => {
  // Given no moves
  // When the tree is keyed
  // Then nothing comes back
  expect(keyMoveTree([])).toEqual([]);
});

it('rejects an illegal move in the tree', () => {
  // Given a tree whose reply to e4 is illegal
  const tree = [move('e4', move('e4'))];

  // When the tree is keyed
  // Then it names the move and where it was tried
  expect(() => keyMoveTree(tree)).toThrow(
    'e4 is illegal from rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -',
  );
});
