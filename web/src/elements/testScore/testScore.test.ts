import { expect, it } from 'vitest';
import type { TestLineResult } from './elements/TestLineResult/TestLineResult';
import { testScore } from './testScore';

it('weights each line move 1.05x the one before', () => {
  // Given a line with its first two moves right and its third wrong
  const lines: TestLineResult[] = [
    { type: 'line', outcomes: ['rightFirstTry', 'rightFirstTry', 'wrong'] },
  ];

  // When the test is scored
  const score = testScore(lines);

  // Then it is 2.05 out of 3.1525
  expect(score).toBe(65);
});

it('weights other-colour moves 0.8x a line, growing the same way', () => {
  // Given a right first line move and a wrong second other-colour move
  const lines: TestLineResult[] = [
    { type: 'line', outcomes: ['rightFirstTry'] },
    { type: 'otherColour', outcomes: ['rightFirstTry', 'wrong'] },
  ];

  // When the test is scored
  const score = testScore(lines);

  // Then it is 1.8 out of 2.64
  expect(score).toBe(68);
});

it.each(['split', 'ownSplit'] as const)(
  'weights every %s move 2, however many there are',
  (type) => {
    // Given a right first line move, and one right and one wrong split move
    const lines: TestLineResult[] = [
      { type: 'line', outcomes: ['rightFirstTry'] },
      { type, outcomes: ['rightFirstTry', 'wrong'] },
    ];

    // When the test is scored
    const score = testScore(lines);

    // Then it is 3 out of 5
    expect(score).toBe(60);
  },
);

it('pools every question across the test rather than averaging lines', () => {
  // Given a perfect three-reply split and a wrong one-reply split
  const lines: TestLineResult[] = [
    {
      type: 'split',
      outcomes: ['rightFirstTry', 'rightFirstTry', 'rightFirstTry'],
    },
    { type: 'split', outcomes: ['wrong'] },
  ];

  // When the test is scored
  const score = testScore(lines);

  // Then it is 6 out of 8, not the mean of 100 and 0
  expect(score).toBe(75);
});

it('leaves out unanswered questions without changing later weights', () => {
  // Given a line with an unanswered first move, then wrong and right
  const lines: TestLineResult[] = [
    { type: 'line', outcomes: ['unanswered', 'wrong', 'rightFirstTry'] },
  ];

  // When the test is scored
  const score = testScore(lines);

  // Then it is 1.1025 out of 2.1525
  expect(score).toBe(51);
});

it('is 100 when every answer is right, whatever the weights add up to', () => {
  // Given 14 right other-colour moves, whose 0.8s don't add up exactly
  const lines = Array.from({ length: 14 }, (): TestLineResult => ({
    type: 'otherColour',
    outcomes: ['rightFirstTry'],
  }));

  // When the test is scored
  const score = testScore(lines);

  // Then no point is lost to rounding
  expect(score).toBe(100);
});

it.each<[string, TestLineResult[]]>([
  ['there are no lines', []],
  ['nothing is answered', [{ type: 'split', outcomes: ['unanswered'] }]],
])('is 100 when %s', (_, lines) => {
  // Given a test with no answers
  // When the test is scored
  const score = testScore(lines);

  // Then it is 100
  expect(score).toBe(100);
});
