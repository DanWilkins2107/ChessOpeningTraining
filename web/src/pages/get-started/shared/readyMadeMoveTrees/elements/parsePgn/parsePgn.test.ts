import { expect, it } from 'vitest';
import { move } from '../../../../../../tests-shared/moveNode';
import { parsePgn } from './parsePgn';

it.each([
  ['no moves', '', []],
  ['a single line', '1. e4 e5 2. Nf3', [move('e4', move('e5', move('Nf3')))]],
  ['no space after move numbers', '1.e4 e5', [move('e4', move('e5'))]],
  ['Black moving first', '12... Kd7 13. Kf6', [move('Kd7', move('Kf6'))]],
  [
    'a sideline, then the main line carrying on',
    '1. e4 e5 (1... c5 2. Nf3) 2. Bc4',
    [move('e4', move('e5', move('Bc4')), move('c5', move('Nf3')))],
  ],
  [
    'a sideline inside a sideline',
    '1. e4 e5 (1... c5 2. Nf3 (2. c3 d5) 2... d6)',
    [
      move(
        'e4',
        move('e5'),
        move('c5', move('Nf3', move('d6')), move('c3', move('d5'))),
      ),
    ],
  ],
  [
    'a sideline on the first move',
    '1. e4 (1. d4 d5) 1... e5',
    [move('e4', move('e5')), move('d4', move('d5'))],
  ],
  [
    'a comment holding brackets and moves',
    '1. e4 {Best (not 1. d4)} e5',
    [{ ...move('e4', move('e5')), comment: 'Best (not 1. d4)' }],
  ],
  [
    'a comment wrapped over lines',
    '1. e4 { Takes\n    the centre }',
    [{ ...move('e4'), comment: 'Takes the centre' }],
  ],
])('reads %s', (_, pgn, expected) => {
  // Given PGN moves

  // When they are parsed
  // Then the tree matches
  expect(parsePgn(pgn)).toEqual(expected);
});

it.each([
  ['a sideline never closed', '1. e4 (1. d4 d5', 'A ( has no matching )'],
  ['a sideline never opened', '1. e4 d5)', 'A ) has no matching ('],
  ['a comment before any move', '{Hi} 1. e4', 'No move just before {Hi}'],
  ['a second comment', '1. e4 {a} {b}', 'No move just before {b}'],
  [
    'a comment opening a sideline',
    '1. e4 ({Or} 1. d4)',
    'No move just before {Or}',
  ],
  [
    'a comment after a sideline',
    '1. e4 (1. d4) {Hi}',
    'No move just before {Hi}',
  ],
])('refuses %s', (_, pgn, message) => {
  // Given PGN whose tree would be a guess

  // When it is parsed, then it fails saying why
  expect(() => parsePgn(pgn)).toThrow(message);
});
