import { pattern } from '../../../../shared/pattern/pattern';

export const PATTERNS_800_TO_1500 = [
  pattern({
    name: 'Learn Openings',
    text: 'The French Defence, Advance Variation: White plays a3 to prepare b4.',
    fen: 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
    moves: ['c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3'],
    attackedSquares: ['b4'],
  }),
  pattern({
    name: 'Learn Tactics',
    text: 'The Greek Gift Sacrifice: give up the bishop on h7, then hunt down the king.',
    fen: 'rnbq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1',
    moves: [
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
    attackedSquares: ['e7'],
    pause: { afterMoves: 1, attackedSquares: ['g8'] },
  }),
  pattern({
    name: 'Learn Checkmates',
    text: 'Smothered mate: give up the queen, and the king is trapped by his own pieces.',
    fen: 'r4r1k/pp1b2pp/2p4N/q7/2Q5/8/PP3PPP/3R2K1 w - - 0 1',
    moves: ['Qg8+', 'Rxg8', 'Nf7#'],
    attackedSquares: ['h8'],
  }),
  pattern({
    name: 'Learn Endgames',
    text: 'The Lucena position: the rook builds a bridge to block the checks.',
    fen: '6K1/4k1P1/8/8/8/8/7r/5R2 w - - 0 1',
    moves: ['Re1+', 'Kd7', 'Re4'],
    attackedSquares: ['g4'],
  }),
];
