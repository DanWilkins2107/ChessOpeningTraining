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

export const PATTERNS_800_TO_1500 = [
  pattern(
    'Learn Openings',
    'Know the traps: this knight attacks the queen and the rook.',
    'r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6',
    'Nxf7',
    'f7',
    ['d8', 'h8'],
  ),
  pattern(
    'Learn Tactics',
    'The king has to move, and the rook takes the queen behind him.',
    '4q3/pp4pp/2p5/4k3/8/1P6/P4PPP/R5K1 w - - 0 1',
    'Re1+',
    'e1',
    ['e5', 'e8'],
  ),
  pattern(
    'Learn Checkmates',
    'The queen and bishop team up against a castled king.',
    'r1b2rk1/pp1n1ppp/2p1p3/q6Q/3P4/2PB4/PP3PPP/R4RK1 w - - 0 1',
    'Qxh7#',
    'h7',
    ['g8'],
  ),
];
