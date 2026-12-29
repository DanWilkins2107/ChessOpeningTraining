import { expect, it } from 'vitest';
import { buildConfidence } from '../../../../../../../../shared/Confidence/Confidence.builder.test';
import { Side } from '../../../../../../../../shared/Side/Side';
import {
  chosenTree,
  move,
} from '../../../../../../../../tests-shared/moveNode';
import {
  BLACK_FIRST_FEN,
  START_KEY,
} from '../../../../../../../../tests-shared/startPosition';
import { learnedPercents } from './learnedPercents';

it('finds the percent of each tree on its own, for its side', () => {
  // Given 1. e4 known fully as White, and trees that share the move
  const confidences = [
    buildConfidence({ position: START_KEY, san: 'e4', confidence: 5 }),
  ];
  const trees = [
    chosenTree('known', [move('e4')]),
    chosenTree('part', [move('e4', move('e5', move('Nf3')))]),
    chosenTree('black', [move('e4')], Side.Black),
  ];

  // When the percents are found
  const found = learnedPercents(trees, confidences);

  // Then each has its own: 5 out of 5, 5 out of 12, and nothing as Black
  expect([...found]).toEqual([
    ['known', 100],
    ['part', 41],
    ['black', 0],
  ]);
});

it('has no percent for a tree with no moves', () => {
  // Given an empty tree beside one with a move
  const trees = [chosenTree('empty', []), chosenTree('new', [move('e4')])];

  // When the percents are found
  const found = learnedPercents(trees, []);

  // Then only the empty one has none
  expect([...found]).toEqual([
    ['empty', null],
    ['new', 0],
  ]);
});

it('plays each tree from its start FEN', () => {
  // Given a White tree from after 1. e4, with 1... e5 known fully
  const position = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -';
  const tree = {
    ...chosenTree('replies', [move('e5')]),
    startFen: BLACK_FIRST_FEN,
  };

  // When its percent is found
  const found = learnedPercents(
    [tree],
    [buildConfidence({ position, san: 'e5', confidence: 2 })],
  );

  // Then 1... e5 counts as the opponent's move, out of 2
  expect([...found]).toEqual([['replies', 100]]);
});
