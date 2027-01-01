import { pattern } from '../../../../shared/pattern/pattern';

export const NEW_TO_CHESS_PATTERNS = [
  pattern({
    name: 'Learn Openings',
    text: 'The best move is for the knight to attack the pawn.',
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
    moves: ['Nf3'],
    attackedSquares: ['e5'],
  }),
  pattern({
    name: 'Learn Tactics',
    text: 'One piece attacks two at once.',
    fen: 'r3k2r/pp3ppp/8/3N4/8/8/PPP2PPP/4K3 w - - 0 1',
    moves: ['Nc7+'],
    attackedSquares: ['a8', 'e8'],
  }),
  pattern({
    name: 'Learn Checkmates',
    text: 'The queen traps the king, with her own king protecting her.',
    fen: '6k1/8/6K1/8/3Q4/8/8/8 w - - 0 1',
    moves: ['Qg7#'],
    attackedSquares: ['g8'],
  }),
];
