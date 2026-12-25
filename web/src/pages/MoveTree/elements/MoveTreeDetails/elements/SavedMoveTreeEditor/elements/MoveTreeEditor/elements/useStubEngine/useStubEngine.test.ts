import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { EngineSettings } from '../../shared/EngineSettings/EngineSettings';
import { useStubEngine } from './useStubEngine';

const KING_AND_PAWN = '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1';
const AFTER_KD1 = '4k3/8/8/8/8/8/4P3/3K4 b - - 1 1';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
});

const renderEngine = () => {
  const hook = renderHook(({ fen }) => useStubEngine(fen), {
    initialProps: { fen: KING_AND_PAWN },
  });
  const change = (changes: Partial<EngineSettings>) =>
    act(() => hook.result.current.changeSettings(changes));
  return { ...hook, change };
};

const searchFor = async (depths: number) => {
  for (let i = 0; i < depths; i += 1) {
    await act(() => vi.advanceTimersByTimeAsync(90));
  }
};

it('stays idle until it is switched on', async () => {
  const { result } = renderEngine();

  await searchFor(3);

  expect(result.current).toMatchObject({
    settings: { on: false },
    depth: 1,
    searching: false,
    lines: [],
  });
});

it('searches deeper until it reaches the depth limit', async () => {
  const { result, change } = renderEngine();
  change({ on: true, maxDepth: 20 });
  expect(result.current).toMatchObject({ depth: 1, searching: true });

  await searchFor(5);
  expect(result.current).toMatchObject({ depth: 6, searching: true });

  await searchFor(30);
  expect(result.current).toMatchObject({ depth: 20, searching: false });
});

it('keeps searching past every limit when there is none', async () => {
  const { result, change } = renderEngine();
  change({ on: true, maxDepth: null });

  await searchFor(60);

  expect(result.current).toMatchObject({ depth: 61, searching: true });
});

it('starts again when the position changes', async () => {
  const { result, change, rerender } = renderEngine();
  change({ on: true });
  await searchFor(5);

  rerender({ fen: AFTER_KD1 });

  expect(result.current).toMatchObject({ depth: 1, searching: true });
});

it('gives as many lines as it is set to', () => {
  const { result, change } = renderEngine();
  change({ on: true });
  expect(result.current.lines).toHaveLength(3);

  change({ lines: 5 });

  expect(result.current.lines).toHaveLength(5);
});
