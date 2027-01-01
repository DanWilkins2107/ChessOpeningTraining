// Stockfish puts "lowerbound" or "upperbound" after a score it hasn't settled
// on yet. Those lines don't match, so they are left out.
export const INFO_MESSAGE_PATTERN =
  /^info depth (\d+) .*multipv (\d+) score (cp|mate) (-?\d+) nodes .* pv (.+)$/;
