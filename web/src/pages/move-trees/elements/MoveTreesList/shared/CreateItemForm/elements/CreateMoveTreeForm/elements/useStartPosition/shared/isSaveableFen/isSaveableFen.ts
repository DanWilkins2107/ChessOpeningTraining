import { Chess } from 'chess.ts';

// Keep in sync with supabase/schemas/tables/move_trees.sql
const SHORT_COUNTERS = /\s\d{1,4}\s+\d{1,4}$/;

export function isSaveableFen(text: string): boolean {
  const fen = text.trim();
  return new Chess().validateFen(fen).valid && SHORT_COUNTERS.test(fen);
}
