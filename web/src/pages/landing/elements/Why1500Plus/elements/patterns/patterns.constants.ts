import { pattern } from '../../../../shared/pattern/pattern';

export const PATTERNS_1500_PLUS = [
  pattern(
    'Remember Your Lines',
    'In the Italian Game, the pawn attacks the bishop and the e5 pawn at once.',
    'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5',
    'd4',
    'd4',
    ['c5', 'e5'],
  ),
  pattern(
    'Punish Mistakes',
    'The bishop gives itself up to drag the king out.',
    'rn1qkb1r/pp1bpppp/1n1p4/2p1P3/2B5/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 4 7',
    'Bxf7+',
    'f7',
    ['e8'],
  ),
  pattern(
    'Know Your Plans',
    'In the Queen’s Gambit, the pawn attacks c6 to leave Black a weakness.',
    '2rqrnk1/1p2bppp/2p1bn2/3p2B1/1P1P4/2NBPN2/2Q2PPP/1R3RK1 w - - 1 15',
    'b5',
    'b5',
    ['c6'],
  ),
];
