import { act, fireEvent, render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { TrainSession } from './page';

it('leads to the repertoire when there is nothing to train', async () => {
  // Given a session with no exercises
  const router = createMemoryRouter(
    [
      { path: '/train/session', element: <TrainSession exercises={[]} /> },
      { path: '*', element: null },
    ],
    { initialEntries: ['/train/session'] },
  );
  render(<RouterProvider router={router} />);
  expect(
    screen.getByRole('heading', { name: 'Nothing to train yet' }),
  ).toBeInTheDocument();

  // When the user follows its button
  await act(async () => {
    fireEvent.click(
      screen.getByRole('button', { name: 'Go to your repertoire' }),
    );
  });

  // Then the repertoire opens
  expect(router.state.location.pathname).toBe('/repertoire');
});
