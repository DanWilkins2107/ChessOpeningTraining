// Every other file and every other rank. Filled even-odd, the squares where they
// cross stay light, which leaves a chessboard.
export const DARK_SQUARES = [1, 3, 5, 7]
  .map((i) => `M${i} 0h1v8h-1zM0 ${i}h8v1h-8z`)
  .join('');
