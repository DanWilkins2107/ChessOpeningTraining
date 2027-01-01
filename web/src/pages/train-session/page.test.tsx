import { QueryClient } from '@tanstack/react-query';
import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { authUserQuery } from '../../shared/authUserQuery/authUserQuery';
import { buildUser } from '../../tests-shared/buildUser';
import { chosenTree, move } from '../../tests-shared/moveNode';
import { queryWrapper } from '../../tests-shared/queryWrapper';
import { TrainSession } from './page';

const TREES_PATH = '/rest/v1/rpc/get_move_trees';
const CONFIDENCES_PATH = '/rest/v1/rpc/get_confidences';
const SETTINGS_PATH = '/rest/v1/profiles';

const ANSWERS = new Map<string, unknown>([
  [TREES_PATH, [chosenTree('e4_tree', [move('e4')])]],
  [CONFIDENCES_PATH, []],
  [SETTINGS_PATH, [{ animate_pieces: false, show_move_hints: true }]],
]);

const TRAINING_LOAD_PATHS = [CONFIDENCES_PATH, TREES_PATH];

const SLOW_MS = 5000;

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

function openSession(slowPath: string) {
  // mock-reason: unit tests have no server, and a real one can't be slow on
  // demand.
  const fetchSpy = vi
    .spyOn(window, 'fetch')
    .mockImplementation(async (input) => {
      const { pathname } = new URL(String(input));
      if (pathname === slowPath)
        await new Promise((resolve) => setTimeout(resolve, SLOW_MS));
      return Response.json(ANSWERS.get(pathname));
    });
  // Not createQueryClient, which signs the user out once it finds no session.
  const client = new QueryClient();
  client.setQueryData(authUserQuery.queryKey, buildUser());
  render(
    <MemoryRouter>
      <TrainSession />
    </MemoryRouter>,
    { wrapper: queryWrapper(client) },
  );
  return () =>
    fetchSpy.mock.calls
      .map(([input]) => new URL(String(input)).pathname)
      .filter((pathname) => TRAINING_LOAD_PATHS.includes(pathname))
      .sort();
}

const elapse = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

it.each([
  ['move trees', TREES_PATH],
  ['confidences', CONFIDENCES_PATH],
  ['settings', SETTINGS_PATH],
])(
  'loads the trees and confidences at once, and only once, when the %s are slow',
  async (_, slowPath) => {
    // Given a session where one load takes seconds
    const requestedTrainingPaths = openSession(slowPath);

    // When it opens
    await elapse(100);

    // Then both have started, without waiting for the slow one
    expect(requestedTrainingPaths()).toEqual(TRAINING_LOAD_PATHS);
    expect(
      screen.queryByText('Play the line as White'),
    ).not.toBeInTheDocument();

    // And once the slow one arrives, training starts with nothing loaded again
    await elapse(SLOW_MS * 2);
    expect(screen.getByText('Play the line as White')).toBeInTheDocument();
    expect(requestedTrainingPaths()).toEqual(TRAINING_LOAD_PATHS);
  },
);
