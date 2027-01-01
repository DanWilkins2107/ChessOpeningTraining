import { afterEach, expect, it, vi } from 'vitest';
import { fakeStockfish } from '../../../../../../../../../../../../tests-shared/fakeStockfish';
import { startStockfish } from './startStockfish';

afterEach(() => {
  vi.unstubAllGlobals();
});

const SEARCH = { fen: 'first', lines: 2, maxDepth: 20, memoryMb: 64 };
const NEXT = { ...SEARCH, fen: 'second' };

const info = (depth: number, rank: number, bound = '') =>
  `info depth ${depth} seldepth 9 multipv ${rank} score cp 5${bound} nodes 1 nps 1 pv e2e4`;

const found = (depth: number, rank: number) => ({
  rank,
  depth,
  sideToMoveScore: { centipawns: 5 },
  moves: ['e2e4'],
});

const start = () => {
  const [onLines, onFinish, onFail] = [vi.fn(), vi.fn(), vi.fn()];
  const workers = fakeStockfish();
  const onDownloadProgress = vi.fn();
  const stockfish = startStockfish({
    onLines,
    onFinish,
    onFail,
    onDownloadProgress,
  });
  return {
    ...stockfish,
    onDownloadProgress,
    worker: workers[0],
    onLines,
    onFinish,
    onFail,
  };
};

it('reports whole percentages and stops listening on quit', async () => {
  const { worker, onDownloadProgress, quit } = start();

  worker.progressPort!.postMessage({ percent: 0.999 });
  worker.progressPort!.postMessage({ percent: 1 });
  await vi.waitFor(() =>
    expect(onDownloadProgress.mock.calls).toEqual([[99], [100]]),
  );

  quit();
  worker.progressPort!.postMessage({ percent: 0.5 });
  await new Promise((resolve) => setTimeout(resolve, 10));
  expect(onDownloadProgress).toHaveBeenCalledTimes(2);
});

it('runs the vendored engine', () => {
  expect(start().worker.url).toBe('/stockfish/stockfish-19.0.2-lite-single.js');
});

it('searches the position with its settings', () => {
  const { search, worker } = start();

  search(SEARCH);

  expect(worker.sent).toEqual([
    'setoption name Hash value 64',
    'setoption name MultiPV value 2',
    'position fen first',
    'go depth 20',
  ]);
});

it('searches until it is stopped when there is no depth limit', () => {
  const { search, worker } = start();

  search({ ...SEARCH, maxDepth: null });

  expect(worker.sent.at(-1)).toBe('go infinite');
});

it('reports the lines once a depth has them all', () => {
  const { search, worker, onLines } = start();
  search(SEARCH);

  worker.say('info string hello', info(1, 1));
  expect(onLines).not.toHaveBeenCalled();

  worker.say(info(1, 2), info(2, 1), info(2, 2));
  expect(onLines.mock.calls).toEqual([
    [SEARCH, [found(1, 1), found(1, 2)]],
    [SEARCH, [found(2, 1), found(2, 2)]],
  ]);
});

it('skips a depth with an unsettled score', () => {
  const { search, worker, onLines } = start();
  search(SEARCH);
  worker.say(info(1, 1), info(1, 2));
  onLines.mockClear();

  worker.say(info(2, 1, ' lowerbound'), info(2, 2));

  expect(onLines).not.toHaveBeenCalled();
});

it('says when the search is finished', () => {
  const { search, worker, onFinish } = start();
  search(SEARCH);

  worker.say('bestmove e2e4');

  expect(onFinish.mock.calls).toEqual([[SEARCH]]);
  expect(worker.sent).toHaveLength(4);
});

it('waits for the last search to stop before starting the next', () => {
  // Given a search
  const { search, worker, onLines, onFinish } = start();
  search(SEARCH);
  worker.sent = [];

  // When another is wanted, then the first is stopped and its lines ignored
  search(NEXT);
  worker.say(info(1, 1), info(1, 2));
  expect(worker.sent).toEqual(['stop']);
  expect(onLines).not.toHaveBeenCalled();

  // When it has stopped, then the next starts, keeping the engine's memory
  worker.say('bestmove e2e4');
  expect(worker.sent).toEqual([
    'stop',
    'setoption name MultiPV value 2',
    'position fen second',
    'go depth 20',
  ]);
  expect(onFinish).not.toHaveBeenCalled();
});

it('stops without starting another when nothing is wanted', () => {
  // Given a search that is stopped
  const { search, worker, onLines, onFinish } = start();
  search(SEARCH);
  worker.sent = [];
  search(null);

  // When the engine stops, with last lines on the way
  worker.say(info(1, 1), info(1, 2), 'bestmove e2e4', info(1, 1), info(1, 2));

  // Then nothing is reported or started
  expect(worker.sent).toEqual(['stop']);
  expect(onLines).not.toHaveBeenCalled();
  expect(onFinish).not.toHaveBeenCalled();
});

it('ignores a stray bestmove', () => {
  const { worker, onFinish } = start();

  worker.say('bestmove e2e4');

  expect(onFinish).not.toHaveBeenCalled();
  expect(worker.sent).toEqual([]);
});

it('ends and reports a worker that breaks', () => {
  const { worker, onFail } = start();

  worker.onerror?.();

  expect(onFail).toHaveBeenCalledOnce();
  expect(worker.terminate).toHaveBeenCalledOnce();
});

it('ends the worker when it quits, and ignores anything late from it', () => {
  const { worker, search, quit, onLines, onFail } = start();
  search(SEARCH);

  quit();
  worker.say(info(1, 1), info(1, 2));
  worker.onerror?.();

  expect(worker.terminate).toHaveBeenCalledOnce();
  expect(onLines).not.toHaveBeenCalled();
  expect(onFail).not.toHaveBeenCalled();
});
