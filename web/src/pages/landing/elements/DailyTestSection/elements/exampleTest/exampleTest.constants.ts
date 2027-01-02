import { Side } from '../../../../../../shared/Side/Side';

const example = (name: string, side: Side, placement: string) => ({
  name,
  side,
  placement,
});

type ExampleTest = ReturnType<typeof example>[];

export const GENERAL_TEST: ExampleTest = [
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
  example('Lucena Position', Side.White, '1K1k4/1P6/8/8/8/8/r7/2R5'),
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
  ),
  example('King and Pawn', Side.White, '4k3/8/4K3/4P3/8/8/8/8'),
];

export const TESTS_BY_LEVEL_PATH: Record<string, ExampleTest> = {
  '/new-to-chess': [
    example(
      'Italian Game',
      Side.White,
      'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R',
    ),
    example('Back-Rank Mate', Side.White, '6k1/5ppp/8/8/8/8/5PPP/3R2K1'),
    example(
      'London System',
      Side.White,
      'rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR',
    ),
    example('Knight Fork', Side.White, 'r3k3/pp3ppp/8/1N6/8/8/PPP2PPP/6K1'),
    example(
      'Stop Scholar’s Mate',
      Side.Black,
      'r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR',
    ),
    example('Two-Rook Mate', Side.White, '6k1/R7/1R6/8/8/8/8/6K1'),
    example('Promote a Pawn', Side.White, '8/4P1k1/8/8/8/8/8/4K3'),
    example(
      'Queen’s Gambit',
      Side.White,
      'rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR',
    ),
    example('Pin', Side.White, '4k3/pp1q1ppp/8/8/8/2N5/PPP2PPP/5BK1'),
    example('Queen Mate', Side.White, '7k/8/5K2/8/8/8/8/6Q1'),
  ],
  '/under-800': [
    example(
      'Scotch Game',
      Side.White,
      'r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R',
    ),
    example('Skewer', Side.White, '8/8/8/3k3q/8/8/5PPP/R5K1'),
    example(
      'Caro-Kann',
      Side.Black,
      'rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR',
    ),
    example('Rook Mate', Side.White, '4k3/8/4K3/8/8/8/8/R7'),
    example(
      'London System',
      Side.White,
      'r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1P3/PP1N1PPP/R2QKBNR',
    ),
    example(
      'Discovered Attack',
      Side.White,
      '4k3/pp3ppp/8/8/3q4/3B4/PP3PPP/3Q2K1',
    ),
    example(
      'Fried Liver',
      Side.White,
      'r1bqkb1r/ppp2Npp/2n5/3np3/2B5/8/PPPP1PPP/RNBQK2R',
    ),
    example('King and Pawn', Side.White, '4k3/8/4K3/4P3/8/8/8/8'),
    example(
      'Queen’s Gambit',
      Side.White,
      'rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR',
    ),
    example('Queen and Bishop', Side.White, '5rk1/5ppp/8/8/8/3Q4/2B2PPP/6K1'),
  ],
  '/800-1500': [
    example(
      'Vienna Gambit',
      Side.White,
      'rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR',
    ),
    example(
      'King’s Indian',
      Side.Black,
      'rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R',
    ),
    example('Smothered Mate', Side.White, 'r6k/6pp/7N/q7/8/1Q6/5PPP/6K1'),
    example('Lucena Position', Side.White, '1K1k4/1P6/8/8/8/8/r7/2R5'),
    example(
      'English',
      Side.White,
      'rnbqkb1r/ppp2ppp/8/3np3/8/2N3P1/PP1PPPBP/R1BQK1NR',
    ),
    example(
      'Sicilian Dragon',
      Side.Black,
      'rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R',
    ),
    example(
      'Greek Gift',
      Side.White,
      'rnbq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R',
    ),
    example('Opposition', Side.White, '8/4k3/8/8/4K3/8/4P3/8'),
    example(
      'Slav Defence',
      Side.Black,
      'rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R',
    ),
    example('Arabian Mate', Side.White, '7k/1R6/5N2/8/8/8/6PP/6K1'),
  ],
  '/1500-plus': [
    example(
      'Catalan',
      Side.White,
      'rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R',
    ),
    example(
      'Sicilian Najdorf',
      Side.Black,
      'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R',
    ),
    example('Philidor Position', Side.White, '8/8/8/8/3kp3/R7/7r/4K3'),
    example(
      'Boden’s Mate',
      Side.White,
      '2kr3r/pp1n1ppp/2p5/8/5B2/5Q2/PPP1BPPP/2KR3R',
    ),
    example(
      'Grünfeld',
      Side.Black,
      'rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR',
    ),
    example('Réti Study', Side.White, '7K/8/k1P5/7p/8/8/8/8'),
    example(
      'Ruy Lopez',
      Side.White,
      'r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1',
    ),
    example(
      'Anastasia’s Mate',
      Side.White,
      '5rk1/1b3ppp/8/3N3Q/8/2R5/5PPP/6K1',
    ),
    example(
      'Nimzo-Indian',
      Side.Black,
      'rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR',
    ),
    example('Vancura Position', Side.White, '8/8/8/3k4/8/p4R2/6K1/r7'),
  ],
};
