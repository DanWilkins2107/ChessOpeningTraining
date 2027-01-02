import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { useState } from 'react';
import { MOVE_TREES_ROUTE_PATH } from '../move-trees/router.constants';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { authUserQuery } from '../../shared/authUserQuery/authUserQuery';
import { buildUser } from '../../tests-shared/buildUser';
import { failRequestsTo } from '../../tests-shared/failRequestsTo';
import { playSquares, testSquare, wait } from '../../tests-shared/playBoard';
import type { TestLine } from '../../../../supabase/functions/start-daily-test/TestLine';
import type { StartedTest } from './elements/TodaysTest/shared/StartedTest/StartedTest';
import { startedTest, TEST_LINES } from './tests-shared/startedTest';
import { DailyTestPage } from './page';
import { withLoadedSettings } from '../../tests-shared/withLoadedSettings';

const isStartTestRequest = (input: RequestInfo | URL) =>
  String(input).endsWith('/functions/v1/start-daily-test');

// Stands in for the server, keeping the test's progress between visits.
const testServer: {
  test: StartedTest | null;
  saveRequests: number;
  respondToSave: () => Promise<Response>;
} = {
  test: startedTest(),
  saveRequests: 0,
  respondToSave: async () => new Response(null, { status: 204 }),
};

// Lets every load and queued save finish, without reaching the next reply.
const settle = () =>
  act(async () => {
    for (let i = 0; i < 20; i++) await vi.advanceTimersByTimeAsync(1);
  });

async function openPage(page = withLoadedSettings(<DailyTestPage />)) {
  cleanup();
  render(page, { wrapper: MemoryRouter });
  await settle();
}

beforeEach(async () => {
  vi.useFakeTimers();
  testServer.test = startedTest();
  testServer.saveRequests = 0;
  testServer.respondToSave = async () => new Response(null, { status: 204 });
  // mock-reason: unit tests have no server to load the test from or save it to.
  vi.spyOn(window, 'fetch').mockImplementation(async (input, init) => {
    if (isStartTestRequest(input))
      return Response.json({ test: testServer.test });
    testServer.saveRequests++;
    const response = await testServer.respondToSave();
    if (response.ok)
      testServer.test = startedTest({
        ...testServer.test,
        ...JSON.parse(String(init?.body)),
      });
    return response;
  });
  await openPage();
});

afterEach(async () => {
  // So a test's last saves can't land in the next one.
  if (vi.isFakeTimers()) await settle();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

// Leaves saves unanswered until the returned function is called.
function holdSaves() {
  let release!: () => void;
  const held = new Promise<void>((resolve) => (release = resolve));
  testServer.respondToSave = async () => {
    await held;
    return new Response(null, { status: 204 });
  };
  return () => release();
}

function expectTestComplete() {
  expect(screen.getByText('10 of 10 done')).toBeInTheDocument();
  expect(
    screen.getByRole('dialog', { name: 'Test complete' }),
  ).toBeInTheDocument();
  expect(testSquare('f3')).toHaveAccessibleName('f3, white knight');
}

const giveUpButton = () => screen.getByRole('button', { name: 'Give up' });

const giveUpLine = (line: TestLine) => {
  // Looked up once, as finding it by role is slow beside a whole board.
  const button = giveUpButton();
  const questions =
    line.type === 'line' || line.type === 'otherColour'
      ? line.askedMoveIndexes.length
      : 1;
  for (let i = 0; i < questions; i++) {
    fireEvent.click(button);
    wait(1500);
  }
};

const moveStates = (list: HTMLElement) =>
  [...list.children].map((move) => move.getAttribute('data-state'));

it('opens on the first line, asking for its first move', () => {
  expect(screen.getByText('Line 1 of 10')).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Your move' }),
  ).toBeInTheDocument();
  expect(screen.getByText('Play the line as White')).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent(
    'Play the move from your move tree.',
  );
});

it('plays the reply after the right move', () => {
  // Given the first line, 1. e4 e5

  // When e4 is played
  playSquares('e2', 'e4');

  // Then it is marked correct, and the board waits for the reply
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
  expect(testSquare('e4')).toHaveAccessibleName('e4, white pawn');
  expect(giveUpButton()).toHaveAttribute('aria-disabled', 'true');

  // And the reply comes, asking for the next move
  wait(700);
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
  expect(screen.getByRole('status')).toHaveTextContent(
    'Play the move from your move tree.',
  );
  expect(giveUpButton()).toHaveAttribute('aria-disabled', 'false');
});

it('takes the next move once the reply is on the board', () => {
  // Given the first line, 1. e4 e5 2. Nf3, played up to e5
  playSquares('e2', 'e4');
  wait(700);

  // When Nf3 is played
  playSquares('g1', 'f3');

  // Then it is marked correct
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
  expect(testSquare('f3')).toHaveAccessibleName('f3, white knight');
});

it('asks again after a wrong move, leaving the board as it was', () => {
  // Given the first line, which starts 1. e4

  // When d4 is played
  playSquares('d2', 'd4');

  // Then it is refused, and the pawn is still on d2
  expect(screen.getByRole('status')).toHaveTextContent('Wrong move, try again');
  expect(testSquare('d2')).toHaveAccessibleName('d2, white pawn');

  // And the right move is still accepted
  playSquares('e2', 'e4');
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
});

it('shows a revealed move for long enough to read it', () => {
  // Given the first line, 1. e4 e5

  // When e4 is revealed
  fireEvent.click(giveUpButton());

  // Then it is played and named, until the reply a moment later
  expect(testSquare('e4')).toHaveAccessibleName('e4, white pawn');
  wait(1499);
  expect(screen.getByRole('status')).toHaveTextContent('The move was e4');
  wait(1);
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
});

it('ignores moves and giving up until the reply has come', () => {
  // Given the first line, 1. e4 e5, with e4 just played
  playSquares('e2', 'e4');

  // When a move is tried for Black, and Give up is clicked
  playSquares('d7', 'd5');
  fireEvent.click(giveUpButton());

  // Then neither does anything
  expect(testSquare('d7')).toHaveAccessibleName('d7, black pawn');
  expect(screen.getByRole('status')).toHaveTextContent('Correct');

  // And the reply comes as usual
  wait(700);
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
});

it('keeps focus on the square through the reply', () => {
  // Given focus on e4
  act(() => testSquare('e4').focus());

  // When e4 is played
  playSquares('e2', 'e4');

  // Then e4 can still hold focus while the reply is on its way
  expect(testSquare('e4')).toHaveFocus();
  expect(testSquare('e4')).toHaveAttribute('tabindex', '0');

  // And after it
  wait(700);
  expect(testSquare('e4')).toHaveFocus();
});

it('keeps focus on the square when the next line flips the board', () => {
  // Given focus on e4, in a line played as White
  act(() => testSquare('e4').focus());

  // When the line ends, and the next is played as Black
  TEST_LINES.slice(0, 2).forEach(giveUpLine);

  // Then focus is still on e4
  expect(screen.getByText('Line 3 of 10')).toBeInTheDocument();
  expect(testSquare('e4')).toHaveFocus();
});

it('keeps focus on Give up after giving up a move', () => {
  // Given focus on Give up
  act(() => giveUpButton().focus());

  // When it is clicked
  fireEvent.click(giveUpButton());

  // Then it can still hold focus while the reply is on its way
  expect(giveUpButton()).toHaveFocus();
  expect(giveUpButton()).toBeEnabled();
});

it('rejects repeats and reveals only the remaining split replies', () => {
  giveUpLine(TEST_LINES[0]);
  expect(screen.getByText('Find 4 replies')).toBeInTheDocument();
  playSquares('c7', 'c5');
  wait(700);
  playSquares('c7', 'c5');
  expect(screen.getByRole('status')).toHaveTextContent(
    "You've already found c5",
  );
  const list = screen.getByRole('list', { name: 'Moves in this split' });
  expect(list).toHaveTextContent('c5???');
  fireEvent.click(giveUpButton());
  expect(list).toHaveTextContent('c5e5 missede6 missedc6 missed');
  expect(moveStates(list)).toEqual(['found', 'missed', 'missed', 'missed']);
  expect(screen.getByRole('status')).toHaveTextContent(
    'The moves were e5, e6, c6',
  );
  wait(1500);
  expect(screen.getByText('Play the line as Black')).toBeInTheDocument();
  expect(screen.getAllByRole('gridcell')[0]).toHaveAccessibleName(
    'h1, white rook',
  );
});

it('marks only the given-up reply as missed', () => {
  giveUpLine(TEST_LINES[0]);
  for (const to of ['e5', 'e6', 'c5']) {
    playSquares(to === 'c5' ? 'c7' : 'e7', to);
    wait(700);
  }

  fireEvent.click(giveUpButton());

  expect(screen.getByRole('status')).toHaveTextContent('The move was c6');
  const list = screen.getByRole('list', { name: 'Moves in this split' });
  expect(list).toHaveTextContent('e5e6c5c6 missed');
  expect(moveStates(list)).toEqual(['found', 'found', 'found', 'missed']);
});

it('marks the given-up moves of an own split as missed', () => {
  TEST_LINES.slice(0, 3).forEach(giveUpLine);
  playSquares('f1', 'c4');
  wait(700);

  fireEvent.click(giveUpButton());

  const list = screen.getByRole('list', { name: 'Moves in this split' });
  expect(list).toHaveTextContent('Bc4Bb5 missedd4 missed');
  expect(moveStates(list)).toEqual(['found', 'missed', 'missed']);
});

it('accepts own split moves in any order, then asks for the opponent move', () => {
  TEST_LINES.slice(0, 3).forEach(giveUpLine);
  expect(screen.getByText('Find your 3 moves')).toBeInTheDocument();
  playSquares('d2', 'd4');
  wait(700);
  playSquares('f1', 'c4');
  wait(700);
  playSquares('f1', 'b5');
  wait(700);
  expect(screen.getByText("Opponent's move")).toBeInTheDocument();
  expect(screen.getByText('What does White play here?')).toBeInTheDocument();
  expect(screen.getAllByRole('gridcell')[0]).toHaveAccessibleName(
    'h1, white rook',
  );
  playSquares('c2', 'c4');
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
  wait(700);
  expect(testSquare('c6')).toHaveAccessibleName('c6, black pawn');
});

it('ends after the last line, with its position still on the board', () => {
  // Given the test

  // When every line is played through
  TEST_LINES.forEach(giveUpLine);

  // Then the test is complete
  expectTestComplete();

  // And the last move's feedback stays, rather than asking for another move
  expect(screen.getByRole('status')).toHaveTextContent('The move was');
});

it('follows the board settings', async () => {
  await openPage(
    withLoadedSettings(<DailyTestPage />, {
      animate_pieces: false,
      show_move_hints: false,
    }),
  );

  fireEvent.click(testSquare('g1'));

  expect(testSquare('g1')).not.toHaveClass('board-square-selected');
  expect(document.querySelector('.board-piece')).toHaveClass(
    'board-piece-still',
  );
});

it('takes the player to their move trees to add moves', async () => {
  cleanup();
  testServer.test = null;
  render(
    withLoadedSettings(
      <MemoryRouter initialEntries={['/daily-test']}>
        <Routes>
          <Route path="/daily-test" element={<DailyTestPage />} />
          <Route path={MOVE_TREES_ROUTE_PATH} element={<h1>Move trees</h1>} />
        </Routes>
      </MemoryRouter>,
    ),
  );
  await settle();
  expect(screen.getByText('No lines yet')).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole('button', { name: 'Go to your move trees' }),
  );
  expect(
    screen.getByRole('heading', { name: 'Move trees' }),
  ).toBeInTheDocument();
});

it('keeps the page around the error when it fails to load', async () => {
  // Given settings that fail to load
  cleanup();
  vi.useRealTimers();
  failRequestsTo('/rest/v1/profiles');
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  client.setQueryData(authUserQuery.queryKey, buildUser());

  // When the page opens
  render(
    <QueryClientProvider client={client}>
      <DailyTestPage />
    </QueryClientProvider>,
    { wrapper: MemoryRouter },
  );

  // Then the error shows beside the board, under the usual heading
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't load your test",
  );
  expect(
    screen.getByRole('heading', { name: 'Daily test' }),
  ).toBeInTheDocument();
  expect(testSquare('e2')).toHaveAccessibleName('e2, white pawn');
});

it('says so when the test fails to load', async () => {
  // Given a server that can't start the test
  cleanup();
  vi.useRealTimers();
  failRequestsTo('/functions/v1/start-daily-test');

  // When the page opens
  render(withLoadedSettings(<DailyTestPage />), { wrapper: MemoryRouter });

  // Then it says so
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't load your test",
  );
});

it('carries on a line where it was left', async () => {
  // Given the first line, 1. e4 e5 2. Nf3, left straight after e4
  playSquares('e2', 'e4');
  await settle();

  // When the page is opened again
  await openPage();

  // Then it asks for 2. Nf3
  expect(screen.getByText('Line 1 of 10')).toBeInTheDocument();
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
  playSquares('g1', 'f3');
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
});

it('carries on a split with the replies found so far', async () => {
  // Given the second line, a split, left after finding c5
  giveUpLine(TEST_LINES[0]);
  await settle();
  playSquares('c7', 'c5');
  await settle();

  // When the page is opened again
  await openPage();

  // Then c5 is still found, and three replies are left
  expect(screen.getByText('Line 2 of 10')).toBeInTheDocument();
  expect(
    screen.getByRole('list', { name: 'Moves in this split' }),
  ).toHaveTextContent('c5???');
});

it("doesn't give a second first try after reopening", async () => {
  // Given a wrong guess at the first line's first move
  playSquares('d2', 'd4');
  await settle();

  // When the page is opened again and the right move, then the next, are played
  await openPage();
  playSquares('e2', 'e4');
  wait(700);
  playSquares('g1', 'f3');
  await settle();

  // Then the first is saved as wrong and the second as right first try
  expect(testServer.test).toMatchObject({
    line_index: 0,
    move_index: 2,
    results: [
      {
        type: 'line',
        correctMoves: ['e4', 'Nf3'],
        outcomes: ['wrong', 'rightFirstTry'],
        missed: false,
      },
    ],
  });
});

it('saves nothing for a repeated split reply', async () => {
  // Given a split with c5 found
  giveUpLine(TEST_LINES[0]);
  playSquares('c7', 'c5');
  wait(700);
  await settle();
  const before = testServer.saveRequests;

  // When c5 is played again
  playSquares('c7', 'c5');
  await settle();

  // Then there is nothing to save
  expect(testServer.saveRequests).toBe(before);
});

it('saves the score with the last answer, and not before', async () => {
  // Given a test on its last line, with a right first try in each split before it
  testServer.test = startedTest({
    line_index: 9,
    results: Array.from({ length: 9 }, () => ({
      type: 'split' as const,
      correctMoves: ['e5'],
      outcomes: ['rightFirstTry' as const],
      missed: false,
    })),
  });
  await openPage();

  // When all but the last of its four questions are given up
  for (let i = 0; i < 3; i++) {
    fireEvent.click(giveUpButton());
    wait(1500);
  }
  await settle();

  // Then there is no score yet
  expect(testServer.test).toMatchObject({
    line_index: 9,
    move_index: 3,
    score: null,
  });

  // And giving up the last saves one: 18 out of 22.31
  fireEvent.click(giveUpButton());
  await settle();
  expect(testServer.test).toMatchObject({ line_index: 10, score: 80 });
});

it('shows a finished test as complete', async () => {
  // Given a test with its last line answered
  testServer.test = startedTest({
    line_index: 10,
    results: TEST_LINES.map(({ type }) => ({
      type,
      correctMoves: ['d4', 'e5', 'c3', 'Nf3'],
      outcomes: Array(4).fill('wrong'),
      missed: false,
    })),
  });

  // When the page is opened
  await openPage();

  // Then it is complete, with the last position on the board
  expectTestComplete();
  expect(screen.getByRole('status')).toHaveTextContent('Test complete');
});

it('stops play when a save fails, until trying again succeeds', async () => {
  // Given a right answer that fails to save
  testServer.respondToSave = async () =>
    Response.json({ message: 'Server down' }, { status: 500 });
  playSquares('e2', 'e4');
  await settle();
  expect(screen.getByRole('alert')).toHaveTextContent("Can't save right now");

  // When trying again fails too
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  await settle();

  // Then play is still stopped
  expect(screen.getByRole('alert')).toBeInTheDocument();

  // When the server recovers
  testServer.respondToSave = async () => new Response(null, { status: 204 });
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  await settle();

  // Then the answer is saved and play goes on
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(testServer.test?.results).toMatchObject([{ correctMoves: ['e4'] }]);
});

it('sends saves one at a time, so the newest is kept', async () => {
  // Given a wrong guess whose save is slow
  const release = holdSaves();
  playSquares('d2', 'd4');
  await settle();

  // When the right move is played before it lands
  playSquares('e2', 'e4');
  await settle();
  expect(testServer.saveRequests).toBe(1);
  release();
  await settle();

  // Then the right move's save lands last
  expect(testServer.saveRequests).toBe(2);
  expect(testServer.test?.results).toMatchObject([
    { correctMoves: ['e4'], outcomes: ['wrong'] },
  ]);
});

it('waits for a save still on its way before loading again', async () => {
  // Given an answer whose save is slow
  function LeavablePage() {
    const [open, setOpen] = useState(true);
    return (
      <>
        <button onClick={() => setOpen(!open)}>Leave or return</button>
        {open && <DailyTestPage />}
      </>
    );
  }
  await openPage(withLoadedSettings(<LeavablePage />));
  const release = holdSaves();
  playSquares('e2', 'e4');
  await settle();

  // When the player leaves the page and returns before it lands
  const leaveOrReturn = screen.getByText('Leave or return');
  fireEvent.click(leaveOrReturn);
  fireEvent.click(leaveOrReturn);
  await settle();
  expect(screen.getByText('Loading…')).toBeInTheDocument();
  release();
  await settle();

  // Then the answer is still there
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
});
