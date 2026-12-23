import { Chess } from 'chess.ts';
import { useEffect, useState } from 'react';

// PROTOTYPE: fake engine output. Real lines come from Stockfish later.
export type Score = number | { mate: number };
export type EngineLine = { score: Score; moves: string[] };
export type EngineSettings = {
  on: boolean;
  lines: number;
  maxDepth: number | null;
  hashMb: number;
};
export type EngineState = {
  settings: EngineSettings;
  setSettings: (s: EngineSettings) => void;
  depth: number;
  searching: boolean;
  nps: number;
  // Scores from white's side.
  lines: EngineLine[];
};

export const ENGINE_NAME = 'Stockfish 17.1';
export const ENGINE_BUILD = 'NNUE lite · WebAssembly · runs on this device';

const ITALIAN =
  'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';

const ITALIAN_LINES: EngineLine[] = [
  {
    score: 0.34,
    moves: 'c3 Nf6 d3 d6 O-O a6 a4 O-O Re1 Ba7 h3 h6 Nbd2 Re8'.split(' '),
  },
  {
    score: 0.21,
    moves: 'O-O Nf6 d3 d6 c3 O-O Re1 a5 Nbd2 Be6 Bxe6 fxe6'.split(' '),
  },
  {
    score: 0.12,
    moves: 'd3 Nf6 c3 d6 O-O h6 Re1 O-O Nbd2 a5 Bb3 Ba7'.split(' '),
  },
  { score: 0.05, moves: 'Nc3 Nf6 d3 d6 Na4 Bb6 Nxb6 axb6 c3'.split(' ') },
  {
    score: -0.08,
    moves: 'b4 Bxb4 c3 Ba5 d4 exd4 O-O d6 cxd4 Bb6'.split(' '),
  },
];

function stubLines(fen: string, count: number): EngineLine[] {
  const whiteToMove = fen.split(' ')[1] === 'w';
  if (fen === ITALIAN) return ITALIAN_LINES.slice(0, count);
  let seed = [...fen].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rand = () => ((seed = (seed * 1103515245 + 12345) >>> 0) % 1000) / 1000;
  const first = new Chess(fen).moves();
  if (first.length === 0) return [];
  const base = Math.round((rand() - 0.4) * 160) / 100;
  return [...first]
    .sort(() => rand() - 0.5)
    .slice(0, count)
    .map((san, i) => {
      const chess = new Chess(fen);
      chess.move(san);
      const moves = [san];
      while (moves.length < 12) {
        const next = chess.moves();
        if (next.length === 0) break;
        const pick = next[Math.floor(rand() * next.length)];
        chess.move(pick);
        moves.push(pick);
      }
      const s = Math.round((base - i * 0.18) * 100) / 100;
      return { score: whiteToMove ? s : -s, moves };
    });
}

export function useStubEngine(fen: string): EngineState {
  const [settings, setSettings] = useState<EngineSettings>({
    on: true,
    lines: 3,
    maxDepth: 30,
    hashMb: 64,
  });
  const [depth, setDepth] = useState(1);
  const limit = settings.maxDepth ?? 99;

  useEffect(() => {
    setDepth(1);
    if (!settings.on) return;
    const timer = setInterval(
      () => setDepth((d) => (d >= limit ? d : d + 1)),
      90,
    );
    return () => clearInterval(timer);
  }, [fen, settings.on, limit, settings.lines]);

  return {
    settings,
    setSettings,
    depth,
    searching: settings.on && depth < limit,
    nps: 1_180_000 + ((depth * 37_000) % 160_000),
    lines: settings.on ? stubLines(fen, settings.lines) : [],
  };
}

export function formatScore(score: Score) {
  if (typeof score !== 'number')
    return `${score.mate > 0 ? '' : '-'}M${Math.abs(score.mate)}`;
  return `${score > 0 ? '+' : ''}${score.toFixed(2)}`;
}

export function whiteShare(score: Score) {
  if (typeof score !== 'number') return score.mate > 0 ? 100 : 0;
  return 50 + 50 * (2 / (1 + Math.exp(-0.4 * score)) - 1);
}

export function firstMoveSquares(fen: string, san: string | undefined) {
  if (san === undefined) return undefined;
  const move = new Chess(fen).move(san);
  return move ? { from: move.from, to: move.to } : undefined;
}
