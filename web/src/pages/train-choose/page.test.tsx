import { fireEvent, render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { TrainChoose } from './page';

const renderPage = () => {
  const router = createMemoryRouter(
    [
      { path: '/train/choose', element: <TrainChoose /> },
      { path: '/train/session', element: null },
    ],
    { initialEntries: ['/train/choose'] },
  );
  render(<RouterProvider router={router} />);
  return router;
};

const button = (name: string) => screen.getByRole('button', { name });
const everyBox = () => screen.getAllByRole('checkbox', { hidden: true });

it('opens with nothing chosen, so training cannot start', () => {
  // Given the page
  // When it renders
  renderPage();

  // Then nothing is ticked and Start training is off
  for (const box of everyBox()) expect(box).not.toBeChecked();
  expect(button('Start training')).toBeDisabled();
});

it('selects everything, then clears it', () => {
  // Given the page
  renderPage();

  // When everything is selected
  fireEvent.click(button('Select all'));

  // Then every box is ticked, those in closed folders included
  for (const box of everyBox()) expect(box).toBeChecked();

  // When it is cleared
  fireEvent.click(button('Clear all'));

  // Then nothing is ticked
  for (const box of everyBox()) expect(box).not.toBeChecked();
  expect(button('Select all')).toBeInTheDocument();
});

it('starts training once a move tree is chosen', () => {
  // Given a chosen move tree
  const router = renderPage();
  const london = screen.getByRole('checkbox', { name: /London System/ });
  fireEvent.click(london);
  expect(london).toBeChecked();

  // When training is started
  fireEvent.click(button('Start training'));

  // Then the training session opens
  expect(router.state.location.pathname).toBe('/train/session');
});
