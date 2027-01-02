import { expect, it } from 'vitest';
import { otherColourStatus } from './otherColourStatus';
import { move, rated } from '../../../../../../../../tests-shared/moveNode';
import {
  START_FEN,
  BLACK_FIRST_FEN,
} from '../../../../../../../../tests-shared/startPosition';

const path = ['e4', 'e5', 'Nf3'];
const seenAsBlack = [move('e4', rated(1, 'e5', move('Nf3')))];
const blackPath = ['e4', 'c5', 'Nf3'];
const seenAsWhite = [rated(1, 'e4', move('c5', rated(1, 'Nf3')))];

it('is unseen when the line has not been seen as your own colour', () => {
  // Given a white line with its reply at 2 but black's tree unlearned
  const trees = {
    startFen: START_FEN,
    white: [move('e4', rated(2, 'e5', move('Nf3')))],
    black: [move('e4', move('e5', move('Nf3')))],
  };

  // When its other-colour status is derived
  const status = otherColourStatus('white', trees, path);

  // Then it is unseen
  expect(status).toBe('unseen');
});

it('is unseen when the line is missing from your own tree', () => {
  // Given a white line with its reply at 2 and an empty black tree
  const trees = {
    startFen: START_FEN,
    white: [move('e4', rated(2, 'e5', move('Nf3')))],
    black: [],
  };

  // When its other-colour status is derived
  const status = otherColourStatus('white', trees, path);

  // Then it is unseen
  expect(status).toBe('unseen');
});

it('is finished when every quizzed reply is at 2', () => {
  // Given a white line seen as black, with its lone reply at 2
  const trees = {
    startFen: START_FEN,
    white: [move('e4', rated(2, 'e5', move('Nf3')))],
    black: seenAsBlack,
  };

  // When its other-colour status is derived
  const status = otherColourStatus('white', trees, path);

  // Then it is finished
  expect(status).toBe('finished');
});

it('is active when a quizzed reply is below 2', () => {
  // Given a white line seen as black, with its lone reply at 1
  const trees = {
    startFen: START_FEN,
    white: [move('e4', rated(1, 'e5', move('Nf3')))],
    black: seenAsBlack,
  };

  // When its other-colour status is derived
  const status = otherColourStatus('white', trees, path);

  // Then it is active
  expect(status).toBe('active');
});

it('ignores replies that have siblings', () => {
  // Given a white line whose first reply has a sibling and is at 0
  const fullPath = ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5'];
  const trees = {
    startFen: START_FEN,
    white: [
      move(
        'e4',
        move('e5', move('Nf3', rated(2, 'Nc6', move('Bb5')))),
        move('c5'),
      ),
    ],
    black: [move('e4', move('e5', move('Nf3', rated(1, 'Nc6', move('Bb5')))))],
  };

  // When its other-colour status is derived
  const status = otherColourStatus('white', trees, fullPath);

  // Then only the lone reply counts, so it is finished
  expect(status).toBe('finished');
});

it('reads a black tree’s quizzed replies from the even path indexes', () => {
  // Given a black line seen as white, with white's lone moves at 2
  const trees = {
    startFen: START_FEN,
    white: seenAsWhite,
    black: [rated(2, 'e4', rated(5, 'c5', rated(1, 'Nf3')))],
  };

  // When its other-colour status is derived for the black tree
  const status = otherColourStatus('black', trees, blackPath);

  // Then a quizzed move below 2 keeps it active
  expect(status).toBe('active');
});

it('is finished for a black tree once white’s lone moves are at 2', () => {
  // Given a black line seen as white, with both white moves at 2
  const trees = {
    startFen: START_FEN,
    white: seenAsWhite,
    black: [rated(2, 'e4', move('c5', rated(2, 'Nf3')))],
  };

  // When its other-colour status is derived for the black tree
  const status = otherColourStatus('black', trees, blackPath);

  // Then it is finished, since black's own moves don't count
  expect(status).toBe('finished');
});

it('treats a missing lone reply as 0', () => {
  // Given a white tree that stops before the path's reply
  const trees = {
    startFen: START_FEN,
    white: [move('e4')],
    black: seenAsBlack,
  };

  // When its other-colour status is derived
  const status = otherColourStatus('white', trees, path);

  // Then the missing reply keeps it active
  expect(status).toBe('active');
});

it('treats lone replies past the end of the tree as 0', () => {
  // Given a longer white line seen as black, whose tree stops after 1...e5
  const longPath = ['e4', 'e5', 'Nf3', 'Nc6'];
  const trees = {
    startFen: START_FEN,
    white: [move('e4', rated(2, 'e5'))],
    black: [move('e4', rated(1, 'e5', move('Nf3', rated(1, 'Nc6'))))],
  };

  // When its other-colour status is derived
  const status = otherColourStatus('white', trees, longPath);

  // Then the missing 2...Nc6 keeps it active
  expect(status).toBe('active');
});

it('follows the path past an earlier sibling move', () => {
  // Given a white tree with 1.d4 before 1.e4, and 1...e5 at 0
  const trees = {
    startFen: START_FEN,
    white: [move('d4', rated(2, 'd5')), move('e4', rated(0, 'e5'))],
    black: seenAsBlack,
  };

  // When its other-colour status is derived
  const status = otherColourStatus('white', trees, path);

  // Then 1...e5 is the reply read, so it is active
  expect(status).toBe('active');
});

it('treats a lone reply as 0 when the moves before it are missing', () => {
  // Given a white tree that doesn't have the path's first move
  const trees = {
    startFen: START_FEN,
    white: [move('d4')],
    black: seenAsBlack,
  };

  // When its other-colour status is derived
  const status = otherColourStatus('white', trees, path);

  // Then the missing reply keeps it active
  expect(status).toBe('active');
});

it('follows the path through a reply that is not the first sibling', () => {
  // Given a white line through 1...c5, the second reply to 1.e4, whose lone
  // reply 2...d6 is at 1
  const sicilianPath = ['e4', 'c5', 'Nf3', 'd6'];
  const trees = {
    startFen: START_FEN,
    white: [
      move(
        'e4',
        move('e5', move('Nf3', rated(2, 'Nc6'))),
        move('c5', move('Nf3', rated(1, 'd6'))),
      ),
    ],
    black: [move('e4', move('c5', move('Nf3', rated(1, 'd6'))))],
  };

  // When its other-colour status is derived
  const status = otherColourStatus('white', trees, sicilianPath);

  // Then 2...d6 is read, not 2...Nc6, so it is active
  expect(status).toBe('active');
});

it('reads the quizzed replies from the start FEN when black moves first', () => {
  // Given a white line from after 1. e4, seen as black, with 1... e5 at 2
  const trees = {
    startFen: BLACK_FIRST_FEN,
    white: [rated(2, 'e5', rated(0, 'Nf3'))],
    black: [rated(1, 'e5', move('Nf3'))],
  };

  // When its other-colour status is derived
  const status = otherColourStatus('white', trees, ['e5', 'Nf3']);

  // Then it is finished, since white's own 2. Nf3 doesn't count
  expect(status).toBe('finished');
});
