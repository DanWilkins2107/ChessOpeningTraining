import { linePosition } from '../../../../../../../../shared/linePosition/linePosition';

const pattern = (
  name: string,
  text: string,
  fen: string,
  move: string,
  movedTo: string,
  attackedSquares: string[],
) => ({
  name,
  text,
  before: linePosition([], fen),
  after: linePosition([move], fen),
  movedTo,
  attackedSquares,
});

export type Pattern = ReturnType<typeof pattern>;

export const NEW_TO_CHESS_PATTERNS = [
  pattern(
    'Learn Openings',
    'The best move is for the knight to attack the pawn.',
    'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
    'Nf3',
    'f3',
    ['e5'],
  ),
  pattern(
    'Learn Tactics',
    'One piece attacks two at once.',
    'r3k2r/pp3ppp/8/3N4/8/8/PPP2PPP/4K3 w - - 0 1',
    'Nc7+',
    'c7',
    ['a8', 'e8'],
  ),
  pattern(
    'Learn Checkmates',
    'The queen traps the king, with her own king protecting her.',
    '6k1/8/6K1/8/3Q4/8/8/8 w - - 0 1',
    'Qg7#',
    'g7',
    ['g8'],
  ),
];

export const UNDER_800_PATTERNS = [
  pattern(
    'Learn Openings',
    'The bishop comes out and aims at the weak pawn next to the king.',
    'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
    'Bc4',
    'c4',
    ['f7'],
  ),
  pattern(
    'Learn Tactics',
    'The knight is pinned: it can’t move, because its king is behind it.',
    'r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 1 4',
    'Bb5',
    'b5',
    ['c6', 'e8'],
  ),
  pattern(
    'Learn Checkmates',
    'The king is trapped behind his own pawns.',
    '6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1',
    'Re8#',
    'e8',
    ['g8'],
  ),
];
