import {
  act,
  createEvent,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { TestComplete } from './TestComplete';

const renderAtPath = (path: string) => {
  const router = createMemoryRouter(
    [
      { path: '/daily-test', element: <TestComplete /> },
      { path: '*', element: null },
    ],
    { initialEntries: [path] },
  );
  render(<RouterProvider router={router} />);
  return router;
};

const clickExit = () =>
  act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Exit Daily Test' }));
  });

it('opens as a dialog', () => {
  // Given a finished test

  // When it renders
  renderAtPath('/daily-test');

  // Then it is an open dialog, named and described by its text
  expect(
    screen.getByRole('dialog', { name: 'Test complete' }),
  ).toHaveAccessibleDescription('Come back tomorrow for a new test');
});

it('exits to the page the test was opened from', async () => {
  // Given a test opened from a link on another page
  const router = renderAtPath('/training');
  await act(() => router.navigate('/daily-test'));

  // When the user exits
  await clickExit();

  // Then they are back on that page
  expect(router.state.location.pathname).toBe('/training');
});

it('exits to the move trees page when the test was opened directly', async () => {
  // Given a test opened by its address
  const router = renderAtPath('/daily-test');

  // When the user exits
  await clickExit();

  // Then they are on the move trees page
  expect(router.state.location.pathname).toBe('/move-trees');
});

it('exits on Escape, rather than closing over the finished test', async () => {
  // Given a finished test
  const router = renderAtPath('/daily-test');
  const dialog = screen.getByRole('dialog');

  // When Escape is pressed, which browsers report as a cancel
  const cancel = createEvent('cancel', dialog, { cancelable: true });
  await act(async () => {
    fireEvent(dialog, cancel);
  });

  // Then the dialog doesn't close itself, and the user is on the move trees page
  expect(cancel.defaultPrevented).toBe(true);
  expect(router.state.location.pathname).toBe('/move-trees');
});
