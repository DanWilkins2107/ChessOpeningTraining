import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { TrainingStats } from './TrainingStats';

const statTexts = () =>
  screen.getAllByRole('definition').map(({ textContent }) => textContent);

it('totals the moves, and averages only the days with a score', () => {
  // Given a day with no score between two with one
  render(<TrainingStats moves={[31, 0, 22]} scores={[70, null, 85]} />);

  // When the stats render

  // Then the total and the rounded average show
  expect(statTexts()).toEqual(['53', '78%']);
});

it('shows a dash for the average before any test is finished', () => {
  // Given no scores
  render(<TrainingStats moves={[0, 0]} scores={[null, null]} />);

  // When the stats render

  // Then there is no average
  expect(statTexts()).toEqual(['0', '–']);
});
