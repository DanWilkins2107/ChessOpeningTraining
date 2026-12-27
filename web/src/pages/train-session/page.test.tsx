import { act, fireEvent, render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { TrainSession } from './page';

it.each([
  { hasMoveTrees: false, action: 'Create a move tree' },
  { hasMoveTrees: true, action: 'Go to your move trees' },
])(
  'leads to the move trees when there is nothing to train and hasMoveTrees is $hasMoveTrees',
  async ({ hasMoveTrees, action }) => {
    // Given a session with no exercises
    const router = createMemoryRouter(
      [
        {
          path: '/train/session',
          element: <TrainSession exercises={[]} hasMoveTrees={hasMoveTrees} />,
        },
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
      fireEvent.click(screen.getByRole('button', { name: action }));
    });

    // Then the page listing the move trees opens
    expect(router.state.location.pathname).toBe('/repertoire');
  },
);
