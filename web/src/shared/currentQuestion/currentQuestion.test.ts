import { expect, it } from 'vitest';
import { currentQuestion } from './currentQuestion';
import { BLACK_FIRST_FEN, START_FEN } from '../../tests-shared/startPosition';

it('asks for the next move of a line only', () => {
  // Given a black line with 1...e5 played and two moves left
  const play = {
    type: 'line' as const,
    side: 'black' as const,
    startFen: START_FEN,
    toPlay: [
      ['e4', 'e5', 'Nf3', 'Nc6'],
      ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6'],
    ],
    done: [['e4', 'e5']],
    missed: false,
  };

  // When the current question is read
  const question = currentQuestion(play);

  // Then black is to find 2...Nc6
  expect(question).toEqual({
    position: ['e4', 'e5', 'Nf3'],
    toMove: 'black',
    expected: ['Nc6'],
    found: [],
  });
});

it("asks for the opponent's next move in an other-colour exercise", () => {
  // Given a white player's other-colour exercise with two replies left
  const play = {
    type: 'otherColour' as const,
    side: 'white' as const,
    startFen: START_FEN,
    toPlay: [
      ['e4', 'e5'],
      ['e4', 'e5', 'Nf3', 'Nc6'],
    ],
    done: [],
    missed: false,
  };

  // When the current question is read
  const question = currentQuestion(play);

  // Then black is to find 1...e5 only
  expect(question).toEqual({
    position: ['e4'],
    toMove: 'black',
    expected: ['e5'],
    found: [],
  });
});

it.each(['split', 'ownSplit'] as const)(
  'asks for every move left in a %s',
  (type) => {
    // Given a split on the first move with 1.c4 found
    const play = {
      type,
      side: 'white' as const,
      startFen: START_FEN,
      toPlay: [['e4'], ['d4']],
      done: [['c4']],
      missed: false,
    };

    // When the current question is read
    const question = currentQuestion(play);

    // Then white is to find the other two
    expect(question).toEqual({
      position: [],
      toMove: 'white',
      expected: ['e4', 'd4'],
      found: ['c4'],
    });
  },
);

it('asks nothing once every move is done', () => {
  // Given an exercise with nothing left to play
  const play = {
    type: 'line' as const,
    side: 'white' as const,
    startFen: START_FEN,
    toPlay: [],
    done: [['e4']],
    missed: false,
  };

  // When the current question is read
  const question = currentQuestion(play);

  // Then there is none
  expect(question).toBeUndefined();
});

it('reads the side to move from the start FEN', () => {
  // Given a white player's line from after 1. e4
  const play = {
    type: 'line' as const,
    side: 'white' as const,
    startFen: BLACK_FIRST_FEN,
    toPlay: [['e5', 'Nf3']],
    done: [],
    missed: false,
  };

  // When the current question is read
  const question = currentQuestion(play);

  // Then white is to find 2. Nf3
  expect(question).toEqual({
    position: ['e5'],
    toMove: 'white',
    expected: ['Nf3'],
    found: [],
  });
});
