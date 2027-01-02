export const START_FEN =
  'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
// The same position as positionKey writes it: no move counters.
export const START_KEY = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
// 1. e4 played, so Black moves first.
export const BLACK_FIRST_FEN =
  'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
// 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3, so Black moves first, on move 4.
export const BLACK_MOVE_4_FEN =
  'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq - 0 4';
// The position after 1. e4, as positionKey writes it.
export const E4_PLAYED_KEY =
  'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -';
// The position after 1. e4 e5, as positionKey writes it.
export const E5_PLAYED_KEY =
  'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -';
