import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { HomeCardFrame } from './HomeCardFrame';

it.each([
  [false, 'home-card home-card-accent'],
  [true, 'home-card home-card-accent home-card-static'],
])('marks a card static only when asked (static: %s)', (isStatic, classes) => {
  // Given a card that is or isn't static
  render(<HomeCardFrame tone="accent" heading="Train" isStatic={isStatic} />);

  // When it renders

  // Then only the static card carries the class that stops its hover lift
  expect(screen.getByRole('region', { name: 'Train' })).toHaveClass(classes, {
    exact: true,
  });
});
