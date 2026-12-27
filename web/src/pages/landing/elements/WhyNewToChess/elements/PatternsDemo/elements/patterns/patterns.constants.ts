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

export const PATTERNS = [
  pattern(
    'An opening move',
    'The knight comes out and attacks a pawn.',
    'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
    'Nf3',
    'f3',
    ['e5'],
  ),
  pattern(
    'The fork',
    'One piece attacks two at once.',
    'r3k2r/pp3ppp/8/3N4/8/8/PPP2PPP/4K3 w - - 0 1',
    'Nc7+',
    'c7',
    ['a8', 'e8'],
  ),
  pattern(
    'The pin',
    'The knight can’t move without exposing its king.',
    'r3k3/ppp2ppp/2n5/8/8/8/PPP2PPP/4KB2 w - - 0 1',
    'Bb5',
    'b5',
    ['e8'],
  ),
  pattern(
    'The back-rank mate',
    'The king is trapped behind its own pawns.',
    '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
    'Rd8#',
    'd8',
    ['g8'],
  ),
];
