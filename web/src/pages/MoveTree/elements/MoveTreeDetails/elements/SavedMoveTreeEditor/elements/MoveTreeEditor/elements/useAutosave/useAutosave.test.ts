import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useAutosave } from './useAutosave';
import { AUTOSAVE_DELAY_MS } from './useAutosave.constants';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

type Save = (value: string) => Promise<unknown>;

function renderAutosave(save: Save, value = 'loaded') {
  return renderHook(({ value }) => useAutosave(value, save), {
    initialProps: { value },
  });
}

const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

// Renders with a save of 'e4' in flight. `settle` makes a change and waits out
// its delay.
async function renderMidSave() {
  const pending: (() => void)[] = [];
  const save = vi.fn<Save>(
    () =>
      new Promise<void>((resolve) => {
        pending.push(resolve);
      }),
  );
  const { rerender, unmount } = renderAutosave(save);
  const settle = async (value: string) => {
    rerender({ value });
    await wait(AUTOSAVE_DELAY_MS);
  };
  await settle('e4');
  return {
    save,
    settle,
    rerender,
    unmount,
    finish: () => act(async () => pending.shift()!()),
  };
}

it('does not save the value it starts with', async () => {
  const save = vi.fn<Save>().mockResolvedValue(undefined);
  renderAutosave(save);

  await wait(AUTOSAVE_DELAY_MS * 5);

  expect(save).not.toHaveBeenCalled();
});

it('saves a second after the last change, once', async () => {
  // Given a change, then another just under a second later
  const save = vi.fn<Save>().mockResolvedValue(undefined);
  const { rerender } = renderAutosave(save);
  rerender({ value: 'e4' });
  await wait(AUTOSAVE_DELAY_MS - 1);
  rerender({ value: 'e4 e5' });

  // When just under a second passes after the second change
  await wait(AUTOSAVE_DELAY_MS - 1);

  // Then nothing is saved yet
  expect(save).not.toHaveBeenCalled();

  // And the latest value alone is saved once the second is up
  await wait(1);
  expect(save.mock.calls).toEqual([['e4 e5']]);
});

it('runs one save at a time, saving newer changes after it', async () => {
  // Given a save in flight
  const { save, settle, finish } = await renderMidSave();

  // When two more changes settle while it runs
  await settle('e4 e5');
  await settle('e4 e5 Nf3');

  // Then no other save starts
  expect(save.mock.calls).toEqual([['e4']]);

  // And the latest value is saved once it finishes
  await finish();
  expect(save.mock.calls).toEqual([['e4'], ['e4 e5 Nf3']]);
});

it('waits for the second after a change made while a save runs', async () => {
  // Given a settled change waiting on a save, and a newer one just made
  const { save, settle, rerender, finish } = await renderMidSave();
  await settle('e4 e5');
  rerender({ value: 'e4 e5 Nf3' });

  // When the save finishes before the newer change settles
  await finish();

  // Then only the newer change is saved, once its own second is up
  expect(save).toHaveBeenCalledTimes(1);
  await wait(AUTOSAVE_DELAY_MS);
  expect(save.mock.calls).toEqual([['e4'], ['e4 e5 Nf3']]);
});

it('carries on after a failed save, saving on the next change', async () => {
  // Given a failed save
  const save = vi
    .fn<Save>()
    .mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValue(undefined);
  const { rerender } = renderAutosave(save);
  rerender({ value: 'e4' });
  await wait(AUTOSAVE_DELAY_MS);

  // When nothing changes, nothing is retried
  await wait(AUTOSAVE_DELAY_MS * 5);
  expect(save).toHaveBeenCalledTimes(1);

  // And the next change is saved
  rerender({ value: 'e4 e5' });
  await wait(AUTOSAVE_DELAY_MS);
  expect(save.mock.calls).toEqual([['e4'], ['e4 e5']]);
});

it('still saves a settled change after unmounting mid-save', async () => {
  // Given a settled change waiting on a save
  const { save, settle, unmount, finish } = await renderMidSave();
  await settle('e4 e5');

  // When it unmounts and the save finishes
  unmount();
  await finish();

  // Then the waiting change is saved
  expect(save.mock.calls).toEqual([['e4'], ['e4 e5']]);
});
