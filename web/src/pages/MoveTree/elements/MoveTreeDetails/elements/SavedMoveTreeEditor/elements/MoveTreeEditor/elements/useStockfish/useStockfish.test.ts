// @vitest-environment jsdom
import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { fakeStockfish } from '../../../../../../../../tests-shared/fakeStockfish';
import type { EngineSettings } from '../../shared/EngineSettings/EngineSettings';
import { useStockfish } from './useStockfish';

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

const PAWN_ENDING = '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1';
const AFTER_KD1 = '4k3/8/8/8/8/8/4P3/3K4 b - - 1 1';
const ONE_LEGAL_MOVE = 'k7/8/1R6/8/8/8/8/K7 b - - 0 1';
const CHECKMATE = '4R1k1/5ppp/8/8/8/8/8/4K3 b - - 0 1';

const pvInfo = (rank: number, move: string) =>
  `info depth 7 seldepth 9 multipv ${rank} score cp 5 nodes 1 nps 1 pv ${move}`;

const renderEngine = (initialFen = PAWN_ENDING) => {
  const workers = fakeStockfish();
  const hook = renderHook(({ fen }) => useStockfish(fen), {
    initialProps: { fen: initialFen },
  });
  const change = (changes: Partial<EngineSettings>) =>
    act(() => hook.result.current.changeSettings(changes));
  const say = (...messages: string[]) =>
    act(() => workers.at(-1)!.say(...messages));
  return { ...hook, workers, change, say };
};

it('loads nothing until it is switched on', () => {
  const { result, workers } = renderEngine();

  expect(workers).toEqual([]);
  expect(result.current).toMatchObject({
    settings: { on: false, lines: 3, maxDepth: 30, memoryMb: 64 },
    failed: false,
    downloadPercent: 0,
    depth: 0,
    searching: false,
    lines: [],
  });
});

it('starts a fresh download after switching off mid-download', async () => {
  const { result, workers, change } = renderEngine();
  change({ on: true });
  workers[0].progressPort!.postMessage({ percent: 0.375 });
  await waitFor(() => expect(result.current.downloadPercent).toBe(37));

  change({ on: false });
  change({ on: true });

  expect(result.current.downloadPercent).toBe(0);
});

it('keeps the settings for next time', () => {
  const { change, unmount } = renderEngine();
  change({ lines: 5 });
  unmount();

  const { result } = renderEngine();

  expect(result.current.settings.lines).toBe(5);
});

it('gives the lines found, until the search finishes', () => {
  // Given the engine on
  const { result, change, say } = renderEngine();
  change({ on: true, lines: 2 });
  expect(result.current).toMatchObject({
    downloadPercent: 0,
    searching: true,
    lines: [],
  });

  // When it finds lines, then they are given
  say(pvInfo(1, 'e2e4'), pvInfo(2, 'e1d1'));
  const lines = [
    { score: { centipawns: 5 }, moves: ['e4'] },
    { score: { centipawns: 5 }, moves: ['Kd1'] },
  ];
  expect(result.current).toMatchObject({
    downloadPercent: null,
    depth: 7,
    searching: true,
    lines,
  });

  // When it finishes, then they stay
  say('bestmove e2e4');
  expect(result.current).toMatchObject({ depth: 7, searching: false, lines });
});

it('drops the lines and searches again when the position changes', () => {
  // Given a finished search
  const { result, workers, change, say, rerender } = renderEngine();
  change({ on: true, lines: 1 });
  say(pvInfo(1, 'e2e4'), 'bestmove e2e4');

  // When the position changes
  rerender({ fen: AFTER_KD1 });

  // Then the same worker searches it, still loaded
  expect(result.current).toMatchObject({
    downloadPercent: null,
    depth: 0,
    searching: true,
    lines: [],
  });
  expect(workers).toHaveLength(1);
  expect(workers[0].sent).toContain(`position fen ${AFTER_KD1}`);
});

it('asks for no more lines than there are legal moves', () => {
  const { workers, change } = renderEngine(ONE_LEGAL_MOVE);

  change({ on: true });

  expect(workers[0].sent).toContain('setoption name MultiPV value 1');
});

it('searches again with a changed depth limit and memory', () => {
  const { workers, change, say } = renderEngine();
  change({ on: true });

  change({ maxDepth: null, memoryMb: 16 });
  say('bestmove e2e4');

  expect(workers[0].sent).toContain('setoption name Hash value 16');
  expect(workers[0].sent.at(-1)).toBe('go infinite');
});

it('does not search when the game is over', () => {
  const { result, workers, change } = renderEngine(CHECKMATE);

  change({ on: true });

  expect(result.current).toMatchObject({ searching: false, lines: [] });
  expect(workers[0].sent).toEqual([]);
});

it('ends the worker when it is switched off or the page is left', () => {
  const { result, workers, change, say, unmount } = renderEngine();
  change({ on: true, lines: 1 });
  say(pvInfo(1, 'e2e4'));

  change({ on: false });
  expect(workers[0].terminate).toHaveBeenCalledOnce();
  expect(result.current).toMatchObject({ searching: false, lines: [] });

  change({ on: true });
  unmount();
  expect(workers[1].terminate).toHaveBeenCalledOnce();
});

it('fails when the worker breaks, until it is switched on again', () => {
  // Given a search with a line
  const { result, workers, change, say } = renderEngine();
  change({ on: true, lines: 1 });
  say(pvInfo(1, 'e2e4'));

  // When the worker breaks
  act(() => workers[0].onerror?.());

  // Then the line goes
  expect(result.current).toMatchObject({
    failed: true,
    downloadPercent: 0,
    depth: 0,
    searching: false,
    lines: [],
  });

  // And switching it off and on tries again
  change({ on: false });
  expect(result.current.failed).toBe(false);
  change({ on: true });
  expect(result.current).toMatchObject({ failed: false, searching: true });
});
