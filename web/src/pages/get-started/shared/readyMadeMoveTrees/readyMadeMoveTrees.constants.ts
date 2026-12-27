import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { Side } from '../../../../shared/Side/Side';
import { parsePgn } from './elements/parsePgn/parsePgn';

// chess.com ratings.
export const RATING_LEVELS = [
  'under_800',
  '800_to_1200',
  '1200_to_1700',
  'over_1700',
] as const;

export type RatingLevel = (typeof RATING_LEVELS)[number];

// Write moves as PGN, which also pastes into any chess site. Sidelines go in
// brackets after the move they replace, and a comment right after its move:
//   {
//     id: 'italian',
//     name: 'Italian Game',
//     side: Side.White,
//     levels: ['under_800'],
//     moves: parsePgn(`
//       1. e4 {Takes the centre} e5 (1... c5 2. Nf3) 2. Nf3 Nc6 3. Bc4
//     `),
//   }
// readyMadeMoveTreesGate checks every move is legal.
export type ReadyMadeMoveTree = {
  // Names the tree in the URL.
  id: string;
  name: string;
  side: Side;
  levels: RatingLevel[];
  // Only for trees that don't begin at the normal start, such as endgames.
  startFen?: string;
  moves: MoveNode[];
};

// TODO 50b2aef3 2027-02-25: replace the placeholders with the real openings. Only
// the Italian Game is written so far.
// The best first pick for each level comes first.
export const OPENINGS: ReadyMadeMoveTree[] = [
  {
    id: 'najdorf',
    name: 'Sicilian Najdorf',
    side: Side.Black,
    levels: ['over_1700'],
    moves: parsePgn(`
      1. e4 c5 {Fight for the centre from the side.} 2. Nf3 d6 3. d4 cxd4
      4. Nxd4 Nf6 5. Nc3 a6 6. Be3 (6. Bg5 e6) 6... e5
    `),
  },
  {
    id: 'queens_gambit',
    name: "Queen's Gambit",
    side: Side.White,
    levels: ['1200_to_1700', 'over_1700'],
    moves: parsePgn(`
      1. d4 {Take space in the centre.} d5
      2. c4 {Offer a pawn to pull theirs away from the centre.}
      e6 (2... dxc4 3. e3 Nf6 4. Bxc4) 3. Nc3 Nf6 4. Bg5 Be7 5. e3
    `),
  },
  {
    id: 'italian',
    name: 'Introduction to the Italian Game',
    side: Side.White,
    levels: ['under_800', '800_to_1200'],
    moves: parsePgn(`
      1. e4 {Take space in the centre, and open the way for your queen and bishop.}
      e5
      2. Nf3 {Bring a knight out and attack the pawn on e5.}
      Nc6 {Protects e5.}
      3. Bc4 {The Italian Game. Point your bishop at f7, which only their king protects.}
      Bc5 {Points at f2, which only your king protects.}
        (3... Nf6 {Attacks your pawn on e4.}
        4. d3 {Protect e4, and open the way for your other bishop.}
        Be7 {Gets ready to castle.}
        5. O-O {Tuck your king away safely, and bring your rook out of the corner.})
      4. c3 {Get ready to push d4 and take the centre.}
      Nf6 {Attacks your pawn on e4.}
      5. d3 {Protect e4 first. You can still push d4 later.}
      d6 {Protects e5 again, and opens the way for their other bishop.}
      6. O-O {Tuck your king away safely, and bring your rook out of the corner.}
    `),
  },
  {
    id: 'london',
    name: 'London System',
    side: Side.White,
    levels: ['under_800', '800_to_1200'],
    moves: parsePgn(`
      1. d4 {Take space in the centre.} d5
      2. Bf4 {Bring this bishop out before your pawns shut it in.}
      Nf6 (2... c5 3. e3 Nc6 4. c3) 3. e3 c5 4. c3
    `),
  },
  {
    id: 'caro_kann',
    name: 'Caro-Kann Defence',
    side: Side.Black,
    levels: ['800_to_1200', '1200_to_1700', 'over_1700'],
    moves: parsePgn(`
      1. e4 c6 {Get ready to challenge the centre with d5.}
      2. d4 d5 {Challenge the pawn on e4 straight away.}
      3. e5 (3. exd5 cxd5 4. Bd3 Nc6)
      3... Bf5 {Bring your bishop out before you play e6.} 4. Nf3 e6
    `),
  },
];

// TODO 86c434b2 2027-02-25: replace these placeholders with the real endgames.
export const ENDGAMES: ReadyMadeMoveTree[] = [
  {
    id: 'king_and_pawn',
    name: 'King and pawn',
    side: Side.White,
    levels: ['under_800', '800_to_1200', '1200_to_1700'],
    startFen: '8/4k3/8/8/4K3/4P3/8/8 w - - 0 1',
    moves: parsePgn(`
      1. Ke5 {Face their king, so it has to give way.}
      Kd7 (1... Kf7 2. Kd6 {Step forward on the side they left.} Ke8 3. Ke6)
      2. Kf6 {Step forward on the side they left.} Ke8 3. Ke6
    `),
  },
  {
    id: 'lucena',
    name: 'Rook endgame: the bridge',
    side: Side.White,
    levels: ['1200_to_1700', 'over_1700'],
    startFen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
    moves: parsePgn(`
      1. Rd1+ {Push their king away from your pawn.}
      Ke7 (1... Ke8 2. Rd4 Ra1 3. Kc7)
      2. Rd4 {Put your rook here to block checks later.} Ra1 3. Kc7
    `),
  },
];
