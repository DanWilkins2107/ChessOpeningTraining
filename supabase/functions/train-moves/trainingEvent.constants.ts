// The same patterns as the training_events checks (supabase/schemas/tables/training_events.sql).
// A FEN without the move counters: board, side to move, castling, en passant.
export const POSITION =
  /^[1-8pnbrqkPNBRQK]{1,8}(\/[1-8pnbrqkPNBRQK]{1,8}){7} [wb] (-|KQ?k?q?|Qk?q?|kq?|q) (-|[a-h][36])$/;
export const SAN =
  /^(O-O(-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?)[+#]?$/;
