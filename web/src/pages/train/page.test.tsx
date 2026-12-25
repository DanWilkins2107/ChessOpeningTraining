import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { Training } from './page';

it.each([
  ['Resume test', '/daily-test'],
  ['Train everything', '/train/session'],
  ['Choose what to train', '/train/choose'],
])('links "%s" to its page', (name, path) => {
  // Given the training page
  render(<Training />, { wrapper: MemoryRouter });

  // When it renders

  // Then the link goes there
  expect(screen.getByRole('link', { name })).toHaveAttribute('href', path);
});
