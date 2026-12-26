import { expect, it } from 'vitest';
import { playMove } from './playMove';
import { START_FEN } from '../../tests-shared/startPosition';

const linePlay = {
  type: 'line' as const,
  side: 'white' as const,
  startFen: START_FEN,
  toPlay: [['e4'], ['e4', 'e5', 'Nf3']],
  done: [],
  missed: false,
};

const splitPlay = {
  type: 'split' as const,
  side: 'white' as const,
  startFen: START_FEN,
  toPlay: [
    ['e4', 'e5'],
    ['e4', 'c5'],
  ],
  done: [['e4', 'e6']],
  missed: false,
};

it('scores a first try as right and moves on', () => {
  // Given a line asking for 1.e4

  // When 1.e4 is played
  const { answer, play, scored } = playMove(linePlay, 'e4');

  // Then it scores as right and 2.Nf3 is next
  expect(answer).toBe('right');
  expect(scored).toEqual([
    { side: 'white', startFen: START_FEN, path: ['e4'], correct: true },
  ]);
  expect(play.toPlay).toEqual([['e4', 'e5', 'Nf3']]);
});

it('lets a wrong move be tried again without scoring it', () => {
  // Given a line asking for 1.e4

  // When 1.d4 is played
  const { answer, play, scored } = playMove(linePlay, 'd4');

  // Then nothing is scored and 1.e4 is still asked for
  expect(answer).toBe('wrong');
  expect(scored).toEqual([]);
  expect(play.toPlay).toEqual(linePlay.toPlay);
});

it('scores a second try as wrong, but not the move after it', () => {
  // Given a split where a wrong move was played
  const { play: missed } = playMove(splitPlay, 'a6');

  // When both moves left are then found
  const first = playMove(missed, 'c5');
  const second = playMove(first.play, 'e5');

  // Then only the first of them scores as wrong, and the split is over
  expect(first.scored).toEqual([
    { side: 'white', startFen: START_FEN, path: ['e4', 'c5'], correct: false },
  ]);
  expect(second.scored).toEqual([
    { side: 'white', startFen: START_FEN, path: ['e4', 'e5'], correct: true },
  ]);
  expect(second.play.toPlay).toEqual([]);
});

it('ignores a repeat of a found split move', () => {
  // Given a split with 1...e6 found

  // When 1...e6 is played again
  const result = playMove(splitPlay, 'e6');

  // Then nothing changes
  expect(result).toEqual({ answer: 'repeat', play: splitPlay, scored: [] });
});

it('refuses a move once the exercise is over', () => {
  // Given an exercise with nothing left to play
  const over = { ...linePlay, toPlay: [] };

  // When a move is played
  const act = () => playMove(over, 'e4');

  // Then it throws
  expect(act).toThrow('The exercise is over');
});

it('plays the other colour in order', () => {
  // Given a black line asked from the other colour
  const otherColour = {
    ...linePlay,
    type: 'otherColour' as const,
    side: 'black' as const,
  };

  // When its later move is played first
  const { answer } = playMove(otherColour, 'Nf3');

  // Then it is wrong
  expect(answer).toBe('wrong');
});

it('plays an own split in any order', () => {
  // Given an own split on the first move
  const ownSplit = {
    ...linePlay,
    type: 'ownSplit' as const,
    toPlay: [['e4'], ['d4']],
  };

  // When its second move is played first
  const { answer, play } = playMove(ownSplit, 'd4');

  // Then it is right and the first is left
  expect(answer).toBe('right');
  expect(play.toPlay).toEqual([['e4']]);
});
