import type { EngineSearch } from '../../../../shared/EngineSearch/EngineSearch';
import type { UciLine } from '../../../../shared/UciLine/UciLine';
import { parseInfo } from './elements/parseInfo/parseInfo';
import { STOCKFISH_URL } from './startStockfish.constants';

type StartStockfishProps = {
  onLines: (search: EngineSearch, lines: UciLine[]) => void;
  onFinish: (search: EngineSearch) => void;
  onDownloadProgress: (percent: number) => void;
  onFail: () => void;
};

export function startStockfish({
  onLines,
  onFinish,
  onDownloadProgress,
  onFail,
}: StartStockfishProps) {
  const worker = new Worker(STOCKFISH_URL);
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
    if (
      line.rank === runningSearch.lines &&
      lines.length === runningSearch.lines
    ) {
      onLines(runningSearch, lines);
    }
  }

  function quit() {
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
    search: (next: EngineSearch | null) => {
      wantedSearch = next;
      if (runningSearch === null) startWantedSearch();
      else worker.postMessage('stop');
    },
    quit,
  };
}
