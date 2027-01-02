import { expect, it } from 'vitest';
import { nextPool } from './nextPool';
import { buildExercise } from '../../../../shared/Exercise/Exercise.builder.test';
import { deriveExercises } from '../../../useExercises/elements/exerciseDeriver/elements/deriveExercises/deriveExercises';
import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { move, rated } from '../../../../tests-shared/moveNode';
import { always } from '../../../../tests-shared/always';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { START_FEN } from '../../../../tests-shared/startPosition';

const lineAt = (san: string) =>
  buildExercise({ side: 'black', path: [san, 'e6'] });
const blackReplyTo = (san: string, confidence = 0) =>
  move(san, rated(confidence, 'e6'));
const blackTree = (...moves: MoveNode[]) => [
  { startFen: START_FEN, white: [], black: moves },
];
const sessionOn = (
  trees: ReturnType<typeof blackTree>,
  pool: Exercise[] = [],
) => ({
  exercises: deriveExercises(trees).filter(({ type }) => type === 'line'),
  pool,
  history: [],
});

it('tops active work up to 15 with new lines at 4 each', () => {
  // Given three active lines worth 2 each and five new lines
  const trees = blackTree(
    blackReplyTo('a3', 1),
    blackReplyTo('b3', 1),
    blackReplyTo('c3', 1),
    ...['d3', 'e3', 'f3', 'g3', 'h3'].map((san) => blackReplyTo(san)),
  );

  // When the pool is drawn, always from the start of what's left
  const pool = nextPool(trees, sessionOn(trees), always(0));

  // Then the active lines are joined by three new ones, taking the work to 18
  expect(pool).toEqual(['a3', 'b3', 'c3', 'd3', 'e3', 'f3'].map(lineAt));
});

it('draws new lines at random', () => {
  // Given three new lines and nothing in training

  // When the pool is drawn, always from the end of what's left
  const trees = blackTree(
    blackReplyTo('a3'),
    blackReplyTo('b3'),
    blackReplyTo('c3'),
  );
  const pool = nextPool(trees, sessionOn(trees), always(0.99));

  // Then they join last first
  expect(pool).toEqual(['c3', 'b3', 'a3'].map(lineAt));
});

it('leaves finished lines out', () => {
  // Given one finished line and one new line

  // When the pool is drawn
  const trees = blackTree(blackReplyTo('a3', 5), blackReplyTo('b3'));
  const pool = nextPool(trees, sessionOn(trees), always(0));

  // Then only the new line is in training
  expect(pool).toEqual([lineAt('b3')]);
});

it('keeps unlearnt lines from the previous pool before drawing others', () => {
  // Given d3 and e3 were in the previous pool but are still unlearnt
  const trees = blackTree(
    blackReplyTo('a3', 1),
    blackReplyTo('b3', 1),
    blackReplyTo('c3', 1),
    ...['d3', 'e3', 'f3', 'g3'].map((san) => blackReplyTo(san)),
  );
  const session = sessionOn(trees, [lineAt('d3'), lineAt('e3')]);

  // When the pool is drawn
  const pool = nextPool(trees, session, always(0));

  // Then d3 and e3 stay, and one more new line tops the work past 15
  expect(pool).toEqual(['a3', 'b3', 'c3', 'd3', 'e3', 'f3'].map(lineAt));
});

it('keeps the previous pool even with enough active work', () => {
  // Given 16 of active work and c3 still unlearnt from the previous pool
  const trees = blackTree(
    ...['a3', 'b3', 'c4', 'd4', 'e4', 'f4', 'g4', 'h4'].map((san) =>
      blackReplyTo(san, 1),
    ),
    blackReplyTo('c3'),
    blackReplyTo('d3'),
  );
  const session = sessionOn(trees, [lineAt('c3')]);

  // When the pool is drawn
  const pool = nextPool(trees, session, always(0));

  // Then c3 stays and no other new line joins
  expect(pool).toContainEqual(lineAt('c3'));
  expect(pool).not.toContainEqual(lineAt('d3'));
});

it('drops a line from the previous pool once it is finished', () => {
  // Given a3 was in the previous pool and is now finished
  const trees = blackTree(blackReplyTo('a3', 5), blackReplyTo('b3'));
  const session = sessionOn(trees, [lineAt('a3')]);

  // When the pool is drawn
  const pool = nextPool(trees, session, always(0));

  // Then only the new line is in training
  expect(pool).toEqual([lineAt('b3')]);
});

it('draws no more once the work is exactly 15', () => {
  // Given four new lines worth 4 each, and active lines worth 2 and 1
  const trees = blackTree(
    ...['a3', 'b3', 'c3', 'd3'].map((san) => blackReplyTo(san)),
    blackReplyTo('e3', 1),
    blackReplyTo('f3', 2),
  );

  // When the pool is drawn
  const pool = nextPool(trees, sessionOn(trees), always(0));

  // Then three new lines join, taking the work to 15
  expect(pool).toEqual(['e3', 'f3', 'a3', 'b3', 'c3'].map(lineAt));
});

it('draws only lines, not the splits on them', () => {
  // Given two new lines that split at black's reply to 1. e4
  const trees = [
    {
      startFen: START_FEN,
      white: [move('e4', move('e5', move('Nf3')), move('c5', move('Nc3')))],
      black: [],
    },
  ];
  const exercises = deriveExercises(trees);
  expect(exercises.map(({ type }) => type)).toContain('split');

  // When the pool is drawn
  const session = { exercises, pool: [], history: [] };
  const pool = nextPool(trees, session, always(0));

  // Then only the lines join
  expect(pool).toEqual([
    buildExercise({ path: ['e4', 'e5', 'Nf3'] }),
    buildExercise({ path: ['e4', 'c5', 'Nc3'] }),
  ]);
});
