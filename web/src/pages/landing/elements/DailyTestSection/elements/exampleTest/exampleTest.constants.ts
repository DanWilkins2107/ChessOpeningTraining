import { Side } from '../../../../../../shared/Side/Side';

const example = (
  name: string,
  side: Side,
  placement: string,
  correct = true,
) => ({ name, side, placement, correct });

// TODO 211a625a 2027-02-25: show each rating its own ten boards.
export const EXAMPLE_TEST = [
  example(
    'Italian Game',
    Side.White,
    'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R',
  ),
  example(
    'Caro-Kann',
    Side.Black,
    'rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR',
  ),
  example('Back-Rank Mate', Side.White, '6k1/5ppp/8/8/8/8/5PPP/3R2K1'),
  example('Lucena Position', Side.White, '1K1k4/1P6/8/8/8/8/r7/2R5', false),
  example(
    'London System',
    Side.White,
    'r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1P3/PP1N1PPP/R2QKBNR',
  ),
  example(
    'King’s Indian',
    Side.Black,
    'rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R',
  ),
  example(
    'English',
    Side.White,
    'rnbqkb1r/ppp2ppp/8/3np3/8/2N3P1/PP1PPPBP/R1BQK1NR',
  ),
  example('Smothered Mate', Side.White, 'r6k/6pp/7N/q7/8/1Q6/5PPP/6K1'),
  example(
    'Sicilian Najdorf',
    Side.Black,
    'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R',
    false,
  ),
  example('King and Pawn', Side.White, '4k3/8/4K3/4P3/8/8/8/8'),
];
