import { pattern } from '../../../../shared/pattern/pattern';

export const PATTERNS_1500_PLUS = [
  pattern({
    name: 'Remember Your Lines',
    text: 'In the Italian Game, the pawn attacks the bishop and the e5 pawn at once.',
    fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5',
    moves: ['d4'],
    attackedSquares: ['c5', 'e5'],
  }),
  pattern({
    name: 'Punish Mistakes',
    text: 'The bishop gives itself up to drag the king out.',
    fen: 'rn1qkb1r/pp1bpppp/1n1p4/2p1P3/2B5/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 4 7',
    moves: ['Bxf7+'],
    attackedSquares: ['e8'],
  }),
  pattern({
    name: 'Know Your Plans',
    text: 'In the Queen’s Gambit, the pawn attacks c6 to leave Black a weakness.',
    fen: '2rqrnk1/1p2bppp/2p1bn2/3p2B1/1P1P4/2NBPN2/2Q2PPP/1R3RK1 w - - 1 15',
    moves: ['b5'],
    attackedSquares: ['c6'],
  }),
];
