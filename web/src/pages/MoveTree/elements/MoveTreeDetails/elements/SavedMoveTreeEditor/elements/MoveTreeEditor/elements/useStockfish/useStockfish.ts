import { useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { Engine } from '../../shared/Engine/Engine';
import type { EngineSettings } from '../../shared/EngineSettings/EngineSettings';
import { toEngineLine } from './elements/toEngineLine/toEngineLine';
import { useAnalysis } from './elements/useAnalysis/useAnalysis';
import type { EngineSearch } from './shared/EngineSearch/EngineSearch';

// Off until it is switched on, as Stockfish is a 1.8 MB download.
export function useStockfish(fen: string): Engine {
  const [settings, setSettings] = useState<EngineSettings>({
    on: false,
    lines: 3,
    maxDepth: 30,
    memoryMb: 64,
  });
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

  const { failed, searching, lines } = useAnalysis(on, search);

  return {
    settings,
    changeSettings: (changes) =>
      setSettings((before) => ({ ...before, ...changes })),
    failed,
    depth: lines[0]?.depth ?? 0,
    searching,
    lines: useMemo(
      () => lines.map((line) => toEngineLine(fen, line)),
      [lines, fen],
    ),
  };
}
