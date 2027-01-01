import { pattern } from '../../../../shared/pattern/pattern';

export const UNDER_800_PATTERNS = [
  pattern({
    name: 'Learn Openings',
    text: 'The bishop comes out and aims at the weak pawn next to the king.',
    fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
    moves: ['Bc4'],
    attackedSquares: ['f7'],
  }),
  pattern({
    name: 'Learn Tactics',
    text: 'The queen is pinned. She can’t escape the rook’s attack, as the king is behind her.',
    fen: 'r3k2r/pp3ppp/8/4q3/8/8/PPP2PPP/R4RK1 w kq - 0 1',
    moves: ['Rfe1'],
    attackedSquares: ['e5', 'e8'],
  }),
  pattern({
    name: 'Learn Checkmates',
    text: 'The king is trapped behind his own pawns.',
    fen: '6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1',
    moves: ['Re8#'],
    attackedSquares: ['g8'],
  }),
];
