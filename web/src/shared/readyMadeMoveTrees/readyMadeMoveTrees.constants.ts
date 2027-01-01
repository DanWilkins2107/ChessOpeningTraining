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
  {
    id: 'caro_kann',
    name: 'Introduction to the Caro-Kann',
    side: Side.Black,
    levels: ['800_to_1500', 'over_1500'],
    moves: parsePgn(`
      1. e4 {White's most common first move, and the move you'll face the
        most.}
      c6 {We play the Caro-Kann. We want to play d5 and be able to take back
        with our c-pawn if White captures.}
      2. d4 {White takes control of the centre with two pawns.}
      d5 {We challenge White's centre by attacking the e4 pawn.}
      3. Nc3 {White develops a knight and defends e4.}
        (3. e5 {This is the Advance Variation. White gains space and stops us
          developing our knight to f6.}
        Bf5 {We develop our bishop now because playing e6 first would block it
          in.}
        4. Nf3 {White develops a knight and defends d4.}
        e6 {We support our d5 pawn and open the diagonal for our other bishop.}
        5. Be2 {White makes room to castle.}
        c5 {We attack the d4 pawn because it's defending White's pawn on e5.}
        6. O-O {White castles to get their king to safety.}
        Nc6 {We develop our knight and put more pressure on d4.})
        (3. exd5 {White takes on d5. This is the Exchange Variation.}
        cxd5 {This is why we played c6. We take back with our c-pawn and keep
          a pawn in the centre.}
        4. Bd3 {White develops a bishop and targets h7.}
        Nc6 {We attack d4. White's bishop on d3 blocks their queen from
          defending it.}
        5. c3 {White defends d4 with a pawn.}
        Nf6 {We develop our knight and defend h7.}
        6. Bf4 {White develops their other bishop and controls the e5 square.}
        Bg4 {We develop our bishop with an attack on White's queen.})
      3... dxe4 {We take on e4 to leave White with just one pawn in the
        centre.}
      4. Nxe4 {White takes back with the knight.}
      Bf5 {We develop our bishop with an attack on the knight.}
      5. Ng3 {White moves the knight out of danger and attacks our bishop.}
      Bg6 {We retreat to g6 so our bishop still controls the same diagonal.}
      6. Nf3 {White develops a knight and can now play Ne5 to attack our
        bishop.}
      Nd7 {We cover e5 with our knight so we can take theirs if it lands
        there.}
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
