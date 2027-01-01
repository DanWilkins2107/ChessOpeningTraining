import { useEffect, useRef, useState } from 'react';
import type { EngineSearch } from '../../shared/EngineSearch/EngineSearch';
import type { UciLine } from '../../shared/UciLine/UciLine';
import { startStockfish } from './elements/startStockfish/startStockfish';

// Runs Stockfish while it is on, and gives what it has found for the search.
export function useAnalysis(on: boolean, search: EngineSearch | null) {
  const [latestResult, setLatestResult] = useState<{
    search: EngineSearch;
    lines: UciLine[];
  } | null>(null);
  const [finished, setFinished] = useState<EngineSearch | null>(null);
  const [downloadPercent, setDownloadPercent] = useState(0);
  const [failed, setFailed] = useState(false);
  const stockfish = useRef<ReturnType<typeof startStockfish> | null>(null);

  useEffect(() => {
    if (!on) return;
    const started = startStockfish({
      onLines: (of, lines) => setLatestResult({ search: of, lines }),
      onDownloadProgress: setDownloadPercent,
      onFinish: setFinished,
      onFail: () => {
        setLatestResult(null);
        setFailed(true);
      },
    });
    stockfish.current = started;
    return () => {
      stockfish.current = null;
      started.quit();
      setDownloadPercent(0);
      setFailed(false);
    };
  }, [on]);

  useEffect(() => {
    stockfish.current?.search(search);
  }, [on, search]);

  return {
    failed,
    latestResult,
    downloadPercent,
    searching: search !== null && finished !== search && !failed,
  };
}
