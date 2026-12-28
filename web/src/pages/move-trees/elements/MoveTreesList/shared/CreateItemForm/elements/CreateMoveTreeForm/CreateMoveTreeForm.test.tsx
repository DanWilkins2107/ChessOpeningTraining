import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { CreateMoveTreeForm } from './CreateMoveTreeForm';

afterEach(() => {
  vi.restoreAllMocks();
});

it('saves without reloading the page', () => {
  // mock-reason: unit tests have no server, and the save's result isn't used.
  vi.spyOn(window, 'fetch').mockReturnValue(new Promise(() => {}));

  // Given the form with a name typed in
  render(
    <QueryClientProvider client={new QueryClient()}>
      <CreateMoveTreeForm
        parentFolder={null}
        modal={false}
        onCreated={() => {}}
        onCancel={() => {}}
      />
    </QueryClientProvider>,
  );
  const nameField = screen.getByLabelText('Move tree name');
  fireEvent.change(nameField, { target: { value: 'Dutch' } });

  // When it is submitted
  const reloads = fireEvent.submit(nameField.closest('form')!);

  // Then the browser's own submit is stopped
  expect(reloads).toBe(false);
});
