import type { MoveNode } from '../MoveNode/MoveNode';
import { Side } from '../Side/Side';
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
  {
    id: 'scholars_mate',
    name: "Stopping Scholar's Mate",
    side: Side.Black,
    levels: ['new_to_chess', 'under_800'],
    moves: parsePgn(`
      1. e4 {White's most common first move, and the move you'll face the most.}
      e5 {There are lots of options here, but we'll respond with the most
        principled move, trying to control the centre with our pawns.}
      2. Qh5 {The opponent may choose to bring their queen out. This attacks our
        e5 pawn early, which we need to defend.}
        (2. Bc4 {The bishop comes out first this time, but it's still aiming at
          f7.}
        Nf6 {We stop the queen coming to h5, and attack the e4 pawn.}
        3. Qf3 {The queen protects e4 and lines up with f7, but our knight is in
          the way.}
        Nc6 {We bring out our other knight. It's ready to jump to d4 and attack
          the queen.}
        4. Ne2 {White stops our knight from coming to d4.}
        Bc5 {We bring out our bishop, aiming at f2. Now we're ready to castle.})
      2... Nc6 {We defend our pawn and develop a piece at the same time.}
      3. Bc4 {This is threatening Scholar's Mate: Qxf7 would be checkmate, as
        the bishop protects the queen.}
      g6 {To defend against this, we block the queen's path to f7.}
      4. Qf3 {The same threat from a new square: Qxf7 would be checkmate again.}
      Nf6 {Now we block the queen's path again, this time with the knight.}
      5. g4 {White wants to play g5 next, to chase our knight away and threaten
        checkmate on f7 again.}
        (5. Ne2 {White's calmer option is to bring out a knight, which also
          keeps our knight out of d4.}
        Bg7 {We fill the gap that g6 left and get ready to castle. The threat is
          over, and White's early queen has gained nothing.})
      5... Nd4 {We attack the queen before White can play g5. Our knight also
        eyes c2, where it would attack the king and rook together.}
      6. Qd1 {The queen goes all the way home to protect c2.}
      d5 {We hit back in the centre. Our pawn attacks the bishop, and our own
        bishop now attacks the g4 pawn.}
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

export const ENDGAMES: ReadyMadeMoveTree[] = [
  {
    id: 'king_and_pawn',
    name: 'King and Pawn v King',
    side: Side.White,
    levels: ['new_to_chess', 'under_800', '800_to_1500'],
    startFen: '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1',
    moves: parsePgn(`
      1. Ke6 {The king goes in front of its pawn. The kings now face each other
        with Black to move, so Black has to step aside. We call this taking the
        opposition.}
      Kd8
        (1... Kf8 2. Kd7 {Black went right, so go left. The king now guards the
          pawn's path.}
        Kf7 3. e5 {Now the pawn can run.}
        Kg6 4. e6 Kf6 5. e7 Kf7 6. e8=Q+)
      2. Kf7 {Black went left, so go right. The king now guards the pawn's
        path.}
      Kd7 3. e5 {Now the pawn can run.}
      Kd8 4. e6 Kc7 5. e7 Kd7 6. e8=Q+
    `),
  },
  {
    id: 'queen_v_pawn',
    name: 'Queen v Pawn about to promote',
    side: Side.White,
    // Not offered at any level yet.
    levels: [],
    startFen: '8/Q7/8/6K1/8/8/2k1p3/8 w - - 0 1',
    moves: parsePgn(`
      1. Qe3 {Attack the pawn, so Black's king has to defend it.}
      Kd1 2. Qd3+ {This check forces the black king to block their own pawn.}
      Ke1 3. Kf4 {Black is blocking their own pawn, so there's time to bring your
        king closer.}
      Kf2
        (3... Kf1 4. Qf3+ {Attack the pawn again, and Black's king has to block it.}
        Ke1 5. Ke3 {Blocked again, so bring your king closer.})
      4. Qf3+ {Attack the pawn again, and Black's king has to block it.}
      Ke1 5. Ke3 {Blocked again, so bring your king closer.}
      Kd1 6. Qxe2+ {One thing to note is that this only works against b, d, e, or
        g pawns. We won't get into the details, but against a, c, f, or h pawns,
        Black has stalemate tricks they can use.}
    `),
  },
  {
    id: 'lucena',
    name: 'Winning with Rook and Pawn v Rook',
    side: Side.White,
    levels: ['over_1500'],
    startFen: '2K5/2P1k3/8/8/8/8/1r6/3R4 w - - 0 1',
    moves: parsePgn(`
      1. Re1+ {Pushes the black king further from the pawn.}
      Kf7
        (1... Kd6 2. Kd8 {If Black tries to get closer to the pawn, they block the
          d-file, and your king can step out without being checked by the rook.}
        Rc2 3. c8=Q Rxc8+ 4. Kxc8)
      2. Re4 {We move our rook to the fourth rank. We call this building the
        bridge. From this position, we give the king an escape route where the
        rook can help it block the checks from the opposition rook.}
      Rb1 3. Kd7 Rd1+ 4. Kc6 Rc1+ 5. Kd6 {The king walks towards the black
        rook, until White's rook can block a check.}
      Rd1+
        (5... Rc2 6. Re5 {Black stopped checking, so the rook heads for c5 to
          block the c-file.}
        Rd2+ 7. Rd5 {The bridge again, one rank higher.}
        Rxd5+ 8. Kxd5 Ke7 9. c8=Q)
      6. Kc5 Rc1+ 7. Rc4 {The bridge is complete: the rook blocks the last
        check, and the pawn promotes.}
      Rxc4+ 8. Kxc4 Ke7 9. c8=Q
    `),
  },
];
