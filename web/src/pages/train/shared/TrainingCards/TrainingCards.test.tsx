import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { TrainingCards } from './TrainingCards';

it('links to training, but not to the daily test, while loading', () => {
  // Given training that is still loading
  render(<TrainingCards training={null} />, { wrapper: MemoryRouter });

  // When the cards render

  // Then only the links that don't depend on it show
  expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual([
    'Choose what to train',
    'Train everything',
  ]);
});

it('labels each stat, with no value, while loading', () => {
  // Given training that is still loading
  render(<TrainingCards training={null} />, { wrapper: MemoryRouter });

  // When the cards render

  // Then every stat has its label and an empty value
  expect(screen.getAllByRole('term').map((term) => term.textContent)).toEqual([
    'Moves trained',
    'Move accuracy',
    'Training streak',
    'Average score',
    'Tests completed',
  ]);
  for (const value of screen.getAllByRole('definition'))
    expect(value).toHaveTextContent(/^$/);
});
