import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../tests-shared/moveNode';
import { BLACK_FIRST_FEN } from '../../../../../../../../../../../../tests-shared/blackFirstPosition';
import { playMove } from './playMove';

it('plays the first move into an empty tree', () => {
  // Given an empty tree

  // When e4 is played from the start
  const played = playMove([], [], 'e4');

  // Then the tree and line hold e4
  expect(played).toEqual({ tree: [move('e4')], line: ['e4'] });
});

it('adds a new move after the existing children as a sideline', () => {
  // Given 1. e4 e5 with a 1. d4 sideline
  const tree = [move('e4', move('e5')), move('d4')];

  // When c5 is played after e4
  const played = playMove(tree, ['e4'], 'c5');

  // Then c5 follows e5 under e4, and d4 is untouched
  expect(played).toEqual({
    tree: [move('e4', move('e5'), move('c5')), move('d4')],
    line: ['e4', 'c5'],
  });
});

it('follows an existing move instead of adding it again', () => {
  // Given 1. e4 with e5 and c5 replies
  const tree = [move('e4', move('e5'), move('c5'))];

  // When c5 is played after e4
  const played = playMove(tree, ['e4'], 'c5');

  // Then the tree is unchanged and the line moves to c5
  expect(played).toEqual({ tree, line: ['e4', 'c5'] });
});

it('stores a move given as squares in SAN', () => {
  // Given an empty tree

  // When the g1 knight is moved to f3
  const played = playMove([], [], { from: 'g1', to: 'f3' });

  // Then it is stored as Nf3
  expect(played).toEqual({ tree: [move('Nf3')], line: ['Nf3'] });
});

it('rejects an illegal move', () => {
  // Given 1. e4 already played
  const tree = [move('e4')];

  // When white tries to move again
  const played = playMove(tree, ['e4'], 'd4');

  // Then nothing is played
  expect(played).toBeNull();
});

it('throws when the line it plays from is not in the tree', () => {
  // Given a tree holding only 1. e4
  const tree = [move('e4')];

  // When a move is played after 1. d4
  const play = () => playMove(tree, ['d4'], 'd5');

  // Then the missing move is reported
  expect(play).toThrow('d4 is not in the tree');
});

it('throws when the line it plays from is illegal', () => {
  // Given a line where white moves twice

  // When a move is played from it
  const play = () => playMove([], ['e4', 'd4'], 'e5');

  // Then the illegal move is reported
  expect(play).toThrow('d4 is illegal in line e4 d4');
});

it('plays from the start FEN when there is one', () => {
  // Given a tree starting after 4. c3, with 4... Nf6 5. d4 played
  const tree = [move('Nf6', move('d4'))];

  // When Black takes on d4
  const played = playMove(tree, ['Nf6', 'd4'], 'exd4', BLACK_FIRST_FEN);

  // Then the capture follows d4
  expect(played).toEqual({
    tree: [move('Nf6', move('d4', move('exd4')))],
    line: ['Nf6', 'd4', 'exd4'],
  });
});
