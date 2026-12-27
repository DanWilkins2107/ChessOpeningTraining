import { act, fireEvent, render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { TrainingExercises } from './TrainingExercises';
import { withLoadedSettings } from '../../../../tests-shared/withLoadedSettings';

it.each([{ hasMoveTrees: false }, { hasMoveTrees: true }])(
  'leads to the move trees when there is nothing to train and hasMoveTrees is $hasMoveTrees',
  async ({ hasMoveTrees }) => {
    // Given a session with no exercises
    const router = createMemoryRouter(
      [
        {
          path: '/train/session',
          element: (
            <TrainingExercises exercises={[]} hasMoveTrees={hasMoveTrees} />
          ),
        },
        { path: '*', element: null },
      ],
      { initialEntries: ['/train/session'] },
    );
    render(withLoadedSettings(<RouterProvider router={router} />));
    expect(
      screen.getByRole('heading', { name: 'Nothing to train yet' }),
    ).toBeInTheDocument();

    // When the user follows its button
    await act(async () => {
      fireEvent.click(
        screen.getByRole('button', { name: 'Go to your move trees' }),
      );
    });

    // Then the page listing the move trees opens
    expect(router.state.location.pathname).toBe('/repertoire');
  },
);
