import { QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import type { ChosenMoveTree } from '../../../../shared/ChosenMoveTree/ChosenMoveTree';
import { chosenTree, move } from '../../../../tests-shared/moveNode';
import { neverSettles } from '../../../../tests-shared/neverSettles';
import { playSquares, testSquare } from '../../../../tests-shared/playBoard';
import { queryClientWithTrees } from '../../tests-shared/queryClientWithTrees';
import { TrainingExercises } from './TrainingExercises';

afterEach(() => {
  vi.restoreAllMocks();
});

const isTrainMovesCall = (input: RequestInfo | URL) =>
  String(input).endsWith('/functions/v1/train-moves');

function recordTrainMoves() {
  // mock-reason: unit tests have no server.
  const fetchSpy = vi
    .spyOn(window, 'fetch')
    .mockImplementation((input) =>
      isTrainMovesCall(input)
        ? Promise.resolve(Response.json({}))
        : neverSettles(),
    );
  return () =>
    fetchSpy.mock.calls
      .filter(([input]) => isTrainMovesCall(input))
      .map(([, init]) => JSON.parse(String(init?.body)));
}

function renderTraining(trees: ChosenMoveTree[]) {
  const router = createMemoryRouter(
    [
      { path: '/train/session', element: <TrainingExercises /> },
      { path: '*', element: null },
    ],
    { initialEntries: ['/train/session'] },
  );
  render(
    <QueryClientProvider client={queryClientWithTrees(trees)}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return router;
}

it.each([
  { trees: [], detail: /^Create a move tree/ },
  { trees: [chosenTree('empty', [])], detail: /^Add some moves/ },
])(
  'leads to the move trees when there is nothing to train: $detail',
  async ({ trees, detail }) => {
    // Given a session with no exercises
    recordTrainMoves();
    const router = renderTraining(trees);
    expect(
      screen.getByRole('heading', { name: 'Nothing to train yet' }),
    ).toBeInTheDocument();
    expect(screen.getByText(detail)).toBeInTheDocument();

    // When the user follows its button
    await act(async () => {
      fireEvent.click(
        screen.getByRole('button', { name: 'Go to your move trees' }),
      );
    });

    // Then the page listing the move trees opens
    expect(router.state.location.pathname).toBe('/move-trees');
  },
);

it('asks for every first move, scoring each in the tree that holds it', async () => {
  // Given two trees that start with different moves
  const sentEvents = recordTrainMoves();
  renderTraining([
    chosenTree('e4_tree', [move('e4')]),
    chosenTree('d4_tree', [move('d4')]),
  ]);
  expect(
    screen.getByRole('heading', { name: 'Find your 2 moves' }),
  ).toBeInTheDocument();

  // When one is played
  playSquares('d2', 'd4');

  // Then the board goes back to the start, to ask for the other
  await vi.waitFor(() =>
    expect(testSquare('d2')).toHaveAccessibleName('d2, white pawn'),
  );
  playSquares('e2', 'e4');

  // And each is scored in its own tree
  await vi.waitFor(() =>
    expect(sentEvents()).toEqual([
      expect.objectContaining({
        moveTreeId: 'd4_tree',
        path: ['d4'],
        correct: true,
      }),
      expect.objectContaining({
        moveTreeId: 'e4_tree',
        path: ['e4'],
        correct: true,
      }),
    ]),
  );
});

it('scores the move played, in the tree that holds it', async () => {
  // Given a line to train
  const sentEvents = recordTrainMoves();
  renderTraining([chosenTree('e4_tree', [move('e4')])]);

  // When its move is played
  playSquares('e2', 'e4');

  // Then it is scored once, and training carries on
  await vi.waitFor(() =>
    expect(sentEvents()).toEqual([
      expect.objectContaining({
        moveTreeId: 'e4_tree',
        path: ['e4'],
        correct: true,
      }),
    ]),
  );
  expect(screen.getByText('1 move trained')).toBeInTheDocument();
});
