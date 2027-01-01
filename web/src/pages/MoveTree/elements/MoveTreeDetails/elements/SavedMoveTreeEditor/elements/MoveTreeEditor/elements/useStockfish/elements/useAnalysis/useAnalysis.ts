import { useEffect, useRef, useState } from 'react';
import type { EngineSearch } from '../../shared/EngineSearch/EngineSearch';
import type { UciLine } from '../../shared/UciLine/UciLine';
import { startStockfish } from './elements/startStockfish/startStockfish';
import { NO_LINES } from './useAnalysis.constants';

// Runs Stockfish while it is on, and gives what it has found for the search.
export function useAnalysis(on: boolean, search: EngineSearch | null) {
  const [found, setFound] = useState<{
    search: EngineSearch;
    lines: UciLine[];
  } | null>(null);
  const [finished, setFinished] = useState<EngineSearch | null>(null);
  const [failed, setFailed] = useState(false);
  const stockfish = useRef<ReturnType<typeof startStockfish> | null>(null);

  useEffect(() => {
    if (!on) return;
    const started = startStockfish({
      onLines: (of, lines) => setFound({ search: of, lines }),
      onFinish: setFinished,
      onFail: () => {
        setFound(null);
        setFailed(true);
      },
    });
    stockfish.current = started;
    return () => {
      stockfish.current = null;
      started.quit();
      setFailed(false);
    };
  }, [on]);

  useEffect(() => {
    stockfish.current?.search(search);
  }, [on, search]);

  return {
    failed,
    loaded: found !== null,
    searching: search !== null && finished !== search && !failed,
    // Lines found for an earlier search are out of date.
    lines: found?.search === search ? found.lines : NO_LINES,
  };
}
