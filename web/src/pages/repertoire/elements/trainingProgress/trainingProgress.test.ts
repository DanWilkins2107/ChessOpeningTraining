import { expect, it } from 'vitest';
import { trainingProgress } from './trainingProgress';

it('has no last training day and no moves for a user who never trained', () => {
  // Given a user with no training days

  // When their progress is worked out
  const progress = trainingProgress(null, '2026-12-19');

  // Then they have not trained, and trained no moves today
  expect(progress).toEqual({
    daysSinceLastTrained: null,
    movesTrainedToday: 0,
  });
});

it("counts today's moves when the last training day is today", () => {
  // Given a user who trained 12 moves today

  // When their progress is worked out
  const progress = trainingProgress(
    { day: '2026-12-19', moves_trained: 12 },
    '2026-12-19',
  );

  // Then they last trained today, with today's moves
  expect(progress).toEqual({ daysSinceLastTrained: 0, movesTrainedToday: 12 });
});

it.each([
  ['2026-12-18', 1],
  ['2026-11-19', 30],
  ['2025-12-19', 365],
])(
  'counts whole days since %s, with no moves today',
  (day, daysSinceLastTrained) => {
    // Given a user whose last training day was before today

    // When their progress is worked out
    const progress = trainingProgress({ day, moves_trained: 12 }, '2026-12-19');

    // Then it counts the days since, and that day's moves are not today's
    expect(progress).toEqual({ daysSinceLastTrained, movesTrainedToday: 0 });
  },
);
