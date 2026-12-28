import { linePosition } from '../../../../../../../../shared/linePosition/linePosition';

const pattern = (
  name: string,
  text: string,
  fen: string,
  moves: string[],
  movedTo: string,
  attackedSquares: string[],
  // An earlier move worth stopping on, such as a sacrifice.
  keyMove?: { count: number; movedTo: string; attackedSquares: string[] },
) => ({
  name,
  text,
  // The start, then the board after each move.
  positions: ['', ...moves].map((_, count) =>
    linePosition(moves.slice(0, count), fen),
  ),
  movedTo,
  attackedSquares,
  keyMove,
});

export const PATTERNS = [
  pattern(
    'Learn Openings',
    'The best move is for the knight to attack the pawn.',
    'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
    ['Nf3'],
    'f3',
    ['e5'],
  ),
  pattern(
    'Learn Tactics',
    'One piece attacks two at once.',
    'r3k2r/pp3ppp/8/3N4/8/8/PPP2PPP/4K3 w - - 0 1',
    ['Nc7+'],
    'c7',
    ['a8', 'e8'],
  ),
  pattern(
    'Learn Checkmates',
    'The queen traps the king, with her own king protecting her.',
    '6k1/8/6K1/8/3Q4/8/8/8 w - - 0 1',
    ['Qg7#'],
    'g7',
    ['g8'],
  ),
];

export const PATTERNS_800_TO_1500 = [
  pattern(
    'Learn Openings',
    'The French Defence, Advance Variation: White plays a3 to prepare b4.',
    'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
    ['c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3'],
    'a3',
    ['b4'],
  ),
  pattern(
    'Learn Tactics',
    'The Greek Gift Sacrifice: give up the bishop on h7, then hunt down the king.',
    'rnbq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1',
    [
      'Bxh7+',
      'Kxh7',
      'Ng5+',
      'Kg8',
      'Qh5',
      'Re8',
      'Qxf7+',
      'Kh8',
      'Qh5+',
      'Kg8',
      'Qh7+',
      'Kf8',
      'Qh8+',
      'Ke7',
      'Qxg7#',
    ],
    'g7',
    ['e7'],
    { count: 1, movedTo: 'h7', attackedSquares: ['g8'] },
  ),
  pattern(
    'Learn Checkmates',
    'Smothered mate: give up the queen, and the king is trapped by his own pieces.',
    'r4r1k/pp1b2pp/2p4N/q7/2Q5/8/PP3PPP/3R2K1 w - - 0 1',
    ['Qg8+', 'Rxg8', 'Nf7#'],
    'f7',
    ['h8'],
  ),
  pattern(
    'Learn Endgames',
    'The Lucena position: the rook builds a bridge to block the checks.',
    '6K1/4k1P1/8/8/8/8/7r/5R2 w - - 0 1',
    ['Re1+', 'Kd7', 'Re4'],
    'e4',
    ['g4'],
  ),
];
