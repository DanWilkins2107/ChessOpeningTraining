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
  {
    id: 'queens_gambit',
    name: "Introduction to the Queen's Gambit",
    side: Side.White,
    levels: ['over_1500'],
    moves: parsePgn(`
      1. d4 {Takes space in the centre, and lets your c1 bishop out.}
      d5 {Takes space too, and stops you playing e4.}
      2. c4 {The Queen's Gambit. Offers a pawn to pull Black's d5 pawn off the
        centre.}
      e6 {The Queen's Gambit Declined. Solid, but it shuts in the c8
        bishop.}
        (2... dxc4 {The Queen's Gambit Accepted. Black can't easily keep the
          pawn.}
        3. Nf3 {Develops, and stops Black playing e5.}
        Nf6 {Develops a knight, and controls e4.}
        4. e3 {Attacks the c4 pawn with your bishop.}
        e6 {Lets the f8 bishop out.}
        5. Bxc4 {You've won the pawn back, with a good bishop.}
        c5 {Attacks your centre.}
        6. O-O {Your king is safe, and your rook comes towards the centre.}
        a6 {Prepares b5, to chase your bishop.}
        7. Bb3 {Steps back early, so b5 no longer gains time.}
        Nc6 {Adds pressure on d4.}
        8. Nc3 {All your minor pieces but one are out. Next, look to push e4.})
        (2... c6 {The Slav. Supports d5 and keeps the c8 bishop free.}
        3. Nf3 {Develops a knight, and controls e5.}
        Nf6 {Develops a knight, and adds support to d5.}
        4. Nc3 {Adds pressure on d5.}
        dxc4 {Now Black threatens to hold the pawn with b5.}
        5. a4 {Stops b5, so you can win the pawn back.}
        Bf5 {Makes it harder for you to play e4.}
        6. e3 {Attacks the c4 pawn with your bishop.}
        e6 {Supports the centre, and lets the f8 bishop out.}
        7. Bxc4 {You've won the pawn back.}
        Bb4 {Pins your knight, to control e4.}
        8. O-O {Your king is safe. Next, look to push e4.})
      3. Nc3 {Adds pressure on d5.}
      Nf6 {Adds another defender to d5.}
      4. Bg5 {Pins the knight that defends d5.}
      Be7 {Breaks the pin.}
      5. e3 {Supports your centre, and lets your other bishop out.}
      O-O {Black's king is safe.}
      6. Nf3 {Develops your other knight, and controls e5.}
      Nbd7 {Supports the f6 knight, and prepares c5.}
      7. Rc1 {Puts your rook on the c-file, which often opens up later.}
      c6 {Supports d5, and blocks the c-file against your rook.}
      8. Bd3 {Completes your development. You're ready to castle.}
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
