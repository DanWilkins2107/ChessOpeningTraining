import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { Side } from '../../../../../../shared/Side/Side';

const opening = (name: string, side: Side, moves: string, correct = true) => ({
  name,
  side,
  correct,
  position: linePosition(moves.split(' ')),
});

const whiteToPlay = (name: string, fen: string, correct = true) => ({
  name,
  side: Side.White,
  correct,
  position: linePosition([], fen),
});

// TODO 211a625a 2027-02-25: show each rating its own ten boards.
export const EXAMPLE_TEST = [
  opening('Italian Game', Side.White, 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3'),
  opening('Caro-Kann', Side.Black, 'e4 c6 d4 d5 e5 Bf5'),
  whiteToPlay('Back-Rank Mate', '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1'),
  whiteToPlay('Lucena Position', '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1', false),
  opening('London System', Side.White, 'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2'),
  opening('King’s Indian', Side.Black, 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O'),
  opening('English', Side.White, 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2'),
  whiteToPlay('Smothered Mate', 'r6k/6pp/7N/q7/8/1Q6/5PPP/6K1 w - - 0 1'),
  opening(
    'Sicilian Najdorf',
    Side.Black,
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6',
    false,
  ),
  whiteToPlay('King and Pawn', '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1'),
];
