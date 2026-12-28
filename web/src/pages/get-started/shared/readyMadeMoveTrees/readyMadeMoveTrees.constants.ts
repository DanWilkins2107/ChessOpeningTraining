import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { Side } from '../../../../shared/Side/Side';
import { parsePgn } from './elements/parsePgn/parsePgn';

export const RATING_LEVELS = [
  'new_to_chess',
  'under_800',
  '800_to_1500',
  'over_1500',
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

// Every level gets a White opening, a Black opening and an endgame.
export const OPENINGS: ReadyMadeMoveTree[] = [
  // TODO e7701e86 2027-02-25: write a comment for each move.
  {
    id: 'queens_gambit',
    name: "Introduction to the Queen's Gambit",
    side: Side.White,
    levels: ['over_1500'],
    moves: parsePgn(`
      1. d4 d5
      2. c4 e6
        (2... dxc4
        3. Nf3 Nf6
        4. e3 e6
        5. Bxc4 c5
        6. O-O a6
        7. Bb3 Nc6
        8. Nc3)
        (2... c6
        3. Nf3 Nf6
        4. Nc3 dxc4
        5. a4 Bf5
        6. e3 e6
        7. Bxc4 Bb4
        8. O-O)
      3. Nc3 Nf6
      4. Bg5 Be7
      5. e3 O-O
      6. Nf3 Nbd7
      7. Rc1 c6
      8. Bd3
    `),
  },
  // TODO 592c1aa9 2027-02-25: write a comment for each move.
  {
    id: 'italian',
    name: 'Introduction to the Italian Game',
    side: Side.White,
    levels: ['new_to_chess', 'under_800', '800_to_1500'],
    moves: parsePgn(`
      1. e4 e5
      2. Nf3 Nc6
      3. Bc4 Bc5
        (3... Nf6
        4. d3 Be7
        5. O-O)
      4. c3 Nf6
      5. d3 d6
      6. O-O
    `),
  },
  // TODO b8d362cb 2027-02-25: write a comment for each move.
  {
    id: 'scholars_mate',
    name: "Stopping Scholar's Mate",
    side: Side.Black,
    levels: ['new_to_chess', 'under_800'],
    moves: parsePgn(`
      1. e4 e5
      2. Qh5
        (2. Bc4 Nf6
        3. Qf3 Nc6
        4. Ne2 Bc5)
      2... Nc6
      3. Bc4 g6
      4. Qf3 Nf6
      5. Ne2
        (5. g4 Nd4
        6. Qd1 d5)
      5... Bg7
    `),
  },
  // TODO b876dcff 2027-02-25: write a comment for each move.
  {
    id: 'caro_kann',
    name: 'Introduction to the Caro-Kann',
    side: Side.Black,
    levels: ['800_to_1500', 'over_1500'],
    moves: parsePgn(`
      1. e4 c6
      2. d4 d5
      3. Nc3
        (3. e5 Bf5
        4. Nf3 e6
        5. Be2 c5
        6. O-O Nc6)
        (3. exd5 cxd5
        4. Bd3 Nc6
        5. c3 Nf6
        6. Bf4 Bg4)
      3... dxe4
      4. Nxe4 Bf5
      5. Ng3 Bg6
      6. Nf3 Nd7
    `),
  },
];

// TODO 86c434b2 2027-02-25: replace these placeholders with the real endgames.
export const ENDGAMES: ReadyMadeMoveTree[] = [
  {
    id: 'king_and_pawn',
    name: 'King and pawn v king',
    side: Side.White,
    levels: ['new_to_chess', 'under_800', '800_to_1500'],
    startFen: '8/4k3/8/8/4K3/4P3/8/8 w - - 0 1',
    moves: parsePgn(`
      1. Ke5 {Face their king, so it has to give way.}
      Kd7 (1... Kf7 2. Kd6 {Step forward on the side they left.} Ke8 3. Ke6)
      2. Kf6 {Step forward on the side they left.} Ke8 3. Ke6
    `),
  },
  {
    id: 'queen_v_pawn',
    name: 'Queen v pawn about to promote',
    side: Side.White,
    // Not offered at any level yet.
    levels: [],
    startFen: 'Q7/8/8/6K1/8/8/3kp3/8 w - - 0 1',
    moves: parsePgn(`
      1. Qd5+ {Check, so Black has no time to promote.}
      Kc2 (1... Ke1 2. Kf4) 2. Qe4+ Kd2 3. Qd4+
    `),
  },
  {
    id: 'lucena',
    name: 'Winning with rook and pawn v rook',
    side: Side.White,
    levels: ['over_1500'],
    startFen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
    moves: parsePgn(`
      1. Rd1+ {Push their king away from your pawn.}
      Ke7 (1... Ke8 2. Rd4 Ra1 3. Kc7)
      2. Rd4 {Put your rook here to block checks later.} Ra1 3. Kc7
    `),
  },
];
