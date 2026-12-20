import { Chess } from 'chess.ts';

// PROTOTYPE: fake engine output. Real lines come from Stockfish later.
export type EngineLine = { score: number | { mate: number }; moves: string[] };

const ITALIAN =
  'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';

export function stubLines(fen: string): EngineLine[] {
  if (fen === ITALIAN)
    return [
      {
        score: 0.34,
        moves: [
          'c3',
          'Nf6',
          'd3',
          'd6',
          'O-O',
          'a6',
          'a4',
          'O-O',
          'Re1',
          'Ba7',
          'h3',
        ],
      },
      {
        score: 0.21,
        moves: ['O-O', 'Nf6', 'd3', 'd6', 'c3', 'O-O', 'Re1', 'a5', 'Nbd2'],
      },
      {
        score: 0.12,
        moves: ['d3', 'Nf6', 'c3', 'd6', 'O-O', 'h6', 'Re1', 'O-O', 'Nbd2'],
      },
    ];
  let seed = [...fen].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rand = () => ((seed = (seed * 1103515245 + 12345) >>> 0) % 1000) / 1000;
  const first = new Chess(fen).moves();
  if (first.length === 0) return [];
  const base = Math.round((rand() - 0.4) * 160) / 100;
  return [...first]
    .sort(() => rand() - 0.5)
    .slice(0, 3)
    .map((san, i) => {
      const chess = new Chess(fen);
      chess.move(san);
      const moves = [san];
      while (moves.length < 10) {
        const next = chess.moves();
        if (next.length === 0) break;
        const pick = next[Math.floor(rand() * next.length)];
        chess.move(pick);
        moves.push(pick);
      }
      return { score: Math.round((base - i * 0.18) * 100) / 100, moves };
    });
}
