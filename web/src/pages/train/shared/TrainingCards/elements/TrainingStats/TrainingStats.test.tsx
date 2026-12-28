import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { TrainingStats } from './TrainingStats';

const statTexts = () =>
  screen.getAllByRole('definition').map(({ textContent }) => textContent);

it('totals the moves, and averages and counts only the days with a score', () => {
  // Given a day with no score between two with one
  render(
    <TrainingStats
      training={{
        moves: [31, 0, 22],
        accuracy: 84,
        streakDays: 2,
        scores: [70, null, 85],
      }}
    />,
  );

  // When the stats render

  // Then the total, rounded average and test count show
  expect(statTexts()).toEqual(['53', '84%', '2 days', '78%', '2']);
});

it('shows a dash for the accuracy and average before any training', () => {
  // Given no moves or scores
  render(
    <TrainingStats
      training={{
        moves: [0, 0],
        accuracy: null,
        streakDays: 0,
        scores: [null, null],
      }}
    />,
  );

  // When the stats render

  // Then there is no accuracy or average, and no tests
  expect(statTexts()).toEqual(['0', '–', '0 days', '–', '0']);
});

it('counts a one-day streak in the singular', () => {
  // Given a streak of one day
  render(
    <TrainingStats
      training={{ moves: [5], accuracy: 80, streakDays: 1, scores: [null] }}
    />,
  );

  // When the stats render

  // Then it says day, not days
  expect(screen.getByText('1 day')).toBeInTheDocument();
});
