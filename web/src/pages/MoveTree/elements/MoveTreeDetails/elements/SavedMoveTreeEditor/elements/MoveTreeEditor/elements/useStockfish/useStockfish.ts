import { useMemo } from 'react';
import { Chess } from 'chess.ts';
import type { Engine } from '../../shared/Engine/Engine';
import { toEngineLine } from './elements/toEngineLine/toEngineLine';
import { useAnalysis } from './elements/useAnalysis/useAnalysis';
import { useEngineSettings } from './elements/useEngineSettings/useEngineSettings';
import type { EngineSearch } from './shared/EngineSearch/EngineSearch';
import type { UciLine } from './shared/UciLine/UciLine';

const NO_LINES: UciLine[] = [];

// Off until it is switched on, as Stockfish is a 1.8 MB download.
export function useStockfish(fen: string): Engine {
  const { settings, changeSettings } = useEngineSettings();
  const { on, maxDepth, memoryMb } = settings;
  const legalMoves = useMemo(() => new Chess(fen).moves().length, [fen]);
  const lineCount = Math.min(settings.lines, legalMoves);
  const search = useMemo<EngineSearch | null>(
    () =>
      on && lineCount > 0
        ? { fen, lines: lineCount, maxDepth, memoryMb }
        : null,
    [on, fen, lineCount, maxDepth, memoryMb],
  );

  const { failed, latestResult, downloadPercent, searching } = useAnalysis(
    on,
    search,
  );

  // Lines found for an earlier search are out of date.
  const lines = latestResult?.search === search ? latestResult.lines : NO_LINES;

  return {
    settings,
    changeSettings,
    failed,
    downloadPercent: latestResult ? null : downloadPercent,
    depth: lines[0]?.depth ?? 0,
    searching,
    lines: useMemo(
      () => lines.map((line) => toEngineLine(fen, line)),
      [lines, fen],
    ),
  };
}
