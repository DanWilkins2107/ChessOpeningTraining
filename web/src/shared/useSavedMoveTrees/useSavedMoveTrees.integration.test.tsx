import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from 'react-error-boundary';
import { afterEach, expect, it, vi } from 'vitest';
import { createQueryClient } from '../../elements/createQueryClient/createQueryClient';
import { authSettled } from '../../tests-shared/authSettled';
import { createTestUser } from '../../tests-shared/testUser';
import { useSavedMoveTrees } from './useSavedMoveTrees';
import { failRequestsTo } from '../../tests-shared/failRequestsTo';

afterEach(() => {
  vi.restoreAllMocks();
});

function FolderCount() {
  const { folders } = useSavedMoveTrees();
  return <p>{folders.length} folders</p>;
}

it("throws the server's error when the move trees fail to load", async () => {
  // Given a signed-in user whose move trees request fails
  const failing = await createTestUser();
  await failing.signIn();
  failRequestsTo('/rest/v1/rpc/get_repertoire');

  // When the hook renders inside an error boundary
  render(
    <QueryClientProvider client={createQueryClient()}>
      <ErrorBoundary fallbackRender={({ error }) => JSON.stringify(error)}>
        <FolderCount />
      </ErrorBoundary>
    </QueryClientProvider>,
  );
  await authSettled();

  // Then the boundary catches the server's error
  expect(await screen.findByText(/Server down/)).toBeInTheDocument();
});
