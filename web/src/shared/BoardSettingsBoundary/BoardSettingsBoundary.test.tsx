import {
  QueryClient,
  QueryClientProvider,
  useSuspenseQuery,
} from '@tanstack/react-query';
import { act, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { buildUser } from '../../tests-shared/buildUser';
import { failRequestsTo } from '../../tests-shared/failRequestsTo';
import { LOADING, Loading } from '../../tests-shared/loadStates';
import { authUserQuery } from '../authUserQuery/authUserQuery';
import { useBoardSettings } from '../useBoardSettings/useBoardSettings';
import { BoardSettingsBoundary } from './BoardSettingsBoundary';

const SETTINGS_ERROR = "Couldn't load all the settings, try again";

afterEach(() => {
  vi.restoreAllMocks();
});

function answerSettingsWith(answer: () => Promise<Response>) {
  // mock-reason: unit tests have no server to load the settings from.
  vi.spyOn(window, 'fetch').mockImplementation(answer);
}

const stillPiecesResponse = async () =>
  Response.json([{ animate_pieces: false, show_move_hints: true }]);

function signedInClient() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  client.setQueryData(authUserQuery.queryKey, buildUser());
  return client;
}

function StubBoard({ load }: { load: () => Promise<string> }) {
  const { data } = useSuspenseQuery({ queryKey: ['moves'], queryFn: load });
  const { animatePieces } = useBoardSettings();
  return (
    <p>
      {data}, {animatePieces ? 'animated' : 'still'}
    </p>
  );
}

const renderStubBoard = (client: QueryClient, load = async () => 'e4') =>
  render(
    <QueryClientProvider client={client}>
      <BoardSettingsBoundary Loading={Loading}>
        <StubBoard load={load} />
      </BoardSettingsBoundary>
    </QueryClientProvider>,
  );

it('waits for the settings, loading the board at the same time', async () => {
  // Given settings that are slow to load
  let answer!: (response: Response) => void;
  const held = new Promise<Response>((resolve) => (answer = resolve));
  answerSettingsWith(() => held);
  const load = vi.fn(async () => 'e4');

  // When a board renders
  renderStubBoard(signedInClient(), load);

  // Then the board's own data loads, but it still shows as loading
  await vi.waitFor(() => expect(load).toHaveBeenCalled());
  expect(screen.getByText(LOADING)).toBeInTheDocument();
  expect(screen.queryByText(/e4/)).not.toBeInTheDocument();

  // And once the settings arrive, the board follows them
  await act(async () => answer(await stillPiecesResponse()));
  expect(await screen.findByText('e4, still')).toBeInTheDocument();
});

it('says so when the settings fail to load, and tries again next time', async () => {
  // Given settings that fail to load
  failRequestsTo('/rest/v1/profiles');
  const client = signedInClient();

  // When a board renders
  const { unmount } = renderStubBoard(client);

  // Then it says so in place of the board
  expect(await screen.findByRole('alert')).toHaveTextContent(SETTINGS_ERROR);
  expect(screen.queryByText(/e4/)).not.toBeInTheDocument();

  // When the server recovers and a board renders again
  unmount();
  answerSettingsWith(stillPiecesResponse);
  renderStubBoard(client);

  // Then the board shows, following the settings
  expect(await screen.findByText('e4, still')).toBeInTheDocument();
});
