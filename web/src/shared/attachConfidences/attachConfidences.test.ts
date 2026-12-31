import { expect, it } from 'vitest';
import { buildConfidence } from '../Confidence/Confidence.builder.test';
import { move, rated } from '../../tests-shared/moveNode';
import {
  START_KEY,
  START_FEN,
  BLACK_FIRST_FEN,
} from '../../tests-shared/startPosition';
import { attachConfidences } from './attachConfidences';

const E4_PLAYED_KEY = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -';
const E5_PLAYED_KEY =
  'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -';

it('gives each move the confidence of its side, position and SAN', () => {
  // Given 1. e4 e5 2. Nf3 with each move trained as white
  const trees = {
    startFen: START_FEN,
    white: [move('e4', move('e5', move('Nf3')))],
    black: [],
  };
  const confidences = [
    buildConfidence({ position: START_KEY, san: 'e4', confidence: 5 }),
    buildConfidence({ position: E4_PLAYED_KEY, san: 'e5', confidence: 2 }),
    buildConfidence({ position: E5_PLAYED_KEY, san: 'Nf3', confidence: 3 }),
  ];

  // When the confidences are attached
  const [found] = attachConfidences([trees])(confidences);

  // Then every move carries its own
  expect(found).toEqual({
    startFen: START_FEN,
    white: [rated(5, 'e4', rated(2, 'e5', rated(3, 'Nf3')))],
    black: [],
  });
});

it('gives an untrained move 0', () => {
  // Given 1. e4 d5 with only 1. e4 trained
  const trees = {
    startFen: START_FEN,
    white: [move('e4', move('d5'))],
    black: [],
  };

  // When the confidences are attached
  const [found] = attachConfidences([trees])([
    buildConfidence({ position: START_KEY, san: 'e4', confidence: 4 }),
  ]);

  // Then 1... d5 has 0
  expect(found.white).toEqual([rated(4, 'e4', rated(0, 'd5'))]);
});

it("keeps one side's confidence off the other side's moves", () => {
  // Given 1. e4 in both trees, trained only as black
  const trees = {
    startFen: START_FEN,
    white: [move('e4')],
    black: [move('e4')],
  };

  // When the confidences are attached
  const [found] = attachConfidences([trees])([
    buildConfidence({
      side: 'black',
      position: START_KEY,
      san: 'e4',
      confidence: 2,
    }),
  ]);

  // Then only black's 1. e4 carries it
  expect(found).toEqual({
    startFen: START_FEN,
    white: [rated(0, 'e4')],
    black: [rated(2, 'e4')],
  });
});

it('shares a confidence between lines reaching the same position', () => {
  // Given 1. Nf3 Nf6 2. Nc3 and 1. Nc3 Nf6 2. Nf3, which transpose
  const trees = {
    startFen: START_FEN,
    white: [
      move('Nf3', move('Nf6', move('Nc3', move('d5')))),
      move('Nc3', move('Nf6', move('Nf3', move('d5')))),
    ],
    black: [],
  };
  const transposed =
    'rnbqkb1r/pppppppp/5n2/8/8/2N2N2/PPPPPPPP/R1BQKB1R b KQkq -';

  // When 2... d5 is known from that position
  const [found] = attachConfidences([trees])([
    buildConfidence({ position: transposed, san: 'd5', confidence: 1 }),
  ]);

  // Then both lines' 2... d5 carry it
  const d5s = found.white.map(
    (first) => first.children[0].children[0].children[0],
  );
  expect(d5s).toEqual([rated(1, 'd5'), rated(1, 'd5')]);
});

it('shares a confidence between trees with different starts', () => {
  // Given 1. e4 e5 from the normal start and 1... e5 from after 1. e4
  const trees = [
    { startFen: START_FEN, white: [move('e4', move('e5'))], black: [] },
    { startFen: BLACK_FIRST_FEN, white: [move('e5')], black: [] },
  ];

  // When 1... e5 is known from that position
  const found = attachConfidences(trees)([
    buildConfidence({ position: E4_PLAYED_KEY, san: 'e5', confidence: 2 }),
  ]);

  // Then both trees' 1... e5 carry it
  expect(found.map(({ white }) => white)).toEqual([
    [rated(0, 'e4', rated(2, 'e5'))],
    [rated(2, 'e5')],
  ]);
});

it('replays the moves before it is given any confidences', () => {
  // Given a tree whose reply to e4 is illegal
  const trees = {
    startFen: START_FEN,
    white: [move('e4', move('e4'))],
    black: [],
  };

  // When only the trees are given
  // Then the illegal move is already found
  expect(() => attachConfidences([trees])).toThrow('e4 is illegal from');
});
