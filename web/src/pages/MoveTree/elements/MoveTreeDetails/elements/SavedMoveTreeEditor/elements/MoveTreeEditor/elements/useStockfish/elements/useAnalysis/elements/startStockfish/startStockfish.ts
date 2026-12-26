import type { EngineSearch } from '../../../../shared/EngineSearch/EngineSearch';
import type { UciLine } from '../../../../shared/UciLine/UciLine';
import { parseInfo } from './elements/parseInfo/parseInfo';
import { STOCKFISH_URL } from './startStockfish.constants';

type StartStockfishProps = {
  // Called with every line, best first, each time the search gets deeper.
  onLines: (search: EngineSearch, lines: UciLine[]) => void;
  onFinish: (search: EngineSearch) => void;
  onFail: () => void;
};

// Runs Stockfish in a worker. It takes one search at a time, so a new one stops
// the last and waits for its "bestmove" before starting.
export function startStockfish({
  onLines,
  onFinish,
  onFail,
}: StartStockfishProps) {
  const worker = new Worker(STOCKFISH_URL);
  let wanted: EngineSearch | null = null;
  let running: EngineSearch | null = null;
  let memoryMb: number | null = null;
  let lines: UciLine[] = [];

  function begin() {
    running = wanted;
    if (running === null) return;
    // Setting the memory also clears it, so only when it changes.
    if (running.memoryMb !== memoryMb) {
      memoryMb = running.memoryMb;
      worker.postMessage(`setoption name Hash value ${memoryMb}`);
    }
    worker.postMessage(`setoption name MultiPV value ${running.lines}`);
    worker.postMessage(`position fen ${running.fen}`);
    worker.postMessage(
      running.maxDepth === null
        ? 'go infinite'
        : `go depth ${running.maxDepth}`,
    );
  }

  function end() {
    const ended = running;
    running = null;
    if (ended !== wanted) begin();
    else if (ended !== null) onFinish(ended);
  }

  function collect(line: UciLine) {
    if (running === null || running !== wanted) return;
    lines = line.rank === 1 ? [line] : [...lines, line];
    // Any other length means a line was skipped, so they don't belong together.
    if (line.rank === running.lines && lines.length === running.lines) {
      onLines(running, lines);
    }
  }

  function quit() {
    // An error can already be on its way, and terminating doesn't stop it.
    worker.onerror = null;
    worker.onmessage = null;
    worker.terminate();
  }

  worker.onerror = () => {
    quit();
    onFail();
  };
  worker.onmessage = ({ data }: MessageEvent<string>) => {
    if (data.startsWith('bestmove')) return end();
    const line = parseInfo(data);
    if (line !== null) collect(line);
  };

  return {
    // null stops searching.
    search: (next: EngineSearch | null) => {
      wanted = next;
      if (running === null) begin();
      else worker.postMessage('stop');
    },
    quit,
  };
}
