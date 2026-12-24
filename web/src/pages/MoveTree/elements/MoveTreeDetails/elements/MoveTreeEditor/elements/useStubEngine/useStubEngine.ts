import { useEffect, useMemo, useState } from 'react';
import type { Engine } from '../../shared/Engine/Engine';
import type { EngineSettings } from '../../shared/EngineSettings/EngineSettings';
import { stubEngineLines } from './elements/stubEngineLines/stubEngineLines';

const DEPTH_MS = 90;
const DEEPEST = 99;

// TODO ad67457d 2027-02-20: remove this once Stockfish is in.
// Stands in for Stockfish: counts the depth up on a timer over placeholder
// lines. Off until it is switched on, so made-up scores never show unasked.
export function useStubEngine(fen: string): Engine {
  const [settings, setSettings] = useState<EngineSettings>({
    on: false,
    lines: 3,
    maxDepth: 30,
    memoryMb: 64,
  });
  const [search, setSearch] = useState({ fen, depth: 1 });

  const lines = useMemo(
    () => (settings.on ? stubEngineLines(fen, settings.lines) : []),
    [fen, settings.on, settings.lines],
  );
  const limit = settings.maxDepth ?? DEEPEST;
  const depth = Math.min(search.fen === fen ? search.depth : 1, limit);
  const searching = lines.length > 0 && depth < limit;

  useEffect(() => {
    if (!searching) return;
    const timer = setTimeout(
      () => setSearch({ fen, depth: depth + 1 }),
      DEPTH_MS,
    );
    return () => clearTimeout(timer);
  }, [searching, fen, depth]);

  return {
    settings,
    changeSettings: (changes) =>
      setSettings((current) => ({ ...current, ...changes })),
    depth,
    searching,
    lines,
  };
}
