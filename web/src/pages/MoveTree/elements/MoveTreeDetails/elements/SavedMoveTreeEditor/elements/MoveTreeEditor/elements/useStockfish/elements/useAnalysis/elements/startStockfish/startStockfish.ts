import type { EngineSearch } from '../../../../shared/EngineSearch/EngineSearch';
import type { UciLine } from '../../../../shared/UciLine/UciLine';
import { parseInfo } from './elements/parseInfo/parseInfo';
import { STOCKFISH_URL } from './startStockfish.constants';

type StartStockfishProps = {
  // Called with every line, best first, each time the search gets deeper.
  onLines: (search: EngineSearch, lines: UciLine[]) => void;
  onFinish: (search: EngineSearch) => void;
  onDownloadProgress: (percent: number) => void;
  onFail: () => void;
};

// Runs Stockfish in a worker. It takes one search at a time, so a new one stops
// the last and waits for its "bestmove" before starting.
export function startStockfish({
  onLines,
  onFinish,
  onDownloadProgress,
  onFail,
}: StartStockfishProps) {
  const worker = new Worker(STOCKFISH_URL);
  // Stockfish reports the fraction of WASM bytes read on a separate port.
  const { port1: progressReceiver, port2: progressSender } =
    new MessageChannel();
  progressReceiver.onmessage = ({
    data,
  }: MessageEvent<{ percent: number }>) => {
    onDownloadProgress(Math.floor(data.percent * 100));
  };
  worker.postMessage({ progressPort: progressSender }, [progressSender]);

  let wantedSearch: EngineSearch | null = null;
  let runningSearch: EngineSearch | null = null;
  let memoryMb: number | null = null;
  let lines: UciLine[] = [];

  function startWantedSearch() {
    runningSearch = wantedSearch;
    if (runningSearch === null) return;
    // Setting the memory also clears it, so only when it changes.
    if (runningSearch.memoryMb !== memoryMb) {
      memoryMb = runningSearch.memoryMb;
      worker.postMessage(`setoption name Hash value ${memoryMb}`);
    }
    worker.postMessage(`setoption name MultiPV value ${runningSearch.lines}`);
    worker.postMessage(`position fen ${runningSearch.fen}`);
    worker.postMessage(
      runningSearch.maxDepth === null
        ? 'go infinite'
        : `go depth ${runningSearch.maxDepth}`,
    );
  }

  function onSearchStopped() {
    const ended = runningSearch;
    runningSearch = null;
    if (ended !== wantedSearch) startWantedSearch();
    else if (ended !== null) onFinish(ended);
  }

  function collect(line: UciLine) {
    if (runningSearch === null || runningSearch !== wantedSearch) return;
    lines = line.rank === 1 ? [line] : [...lines, line];
    // Any other length means a line was skipped, so they don't belong together.
    if (
      line.rank === runningSearch.lines &&
      lines.length === runningSearch.lines
    ) {
      onLines(runningSearch, lines);
    }
  }

  function quit() {
    // An error can already be on its way, and terminating doesn't stop it.
    worker.onerror = null;
    worker.onmessage = null;
    progressReceiver.onmessage = null;
    progressReceiver.close();
    worker.terminate();
  }

  worker.onerror = () => {
    quit();
    onFail();
  };
  worker.onmessage = ({ data }: MessageEvent<string>) => {
    if (data.startsWith('bestmove')) return onSearchStopped();
    const line = parseInfo(data);
    if (line !== null) collect(line);
  };

  return {
    // null stops searching.
    search: (next: EngineSearch | null) => {
      wantedSearch = next;
      if (runningSearch === null) startWantedSearch();
      else worker.postMessage('stop');
    },
    quit,
  };
}
