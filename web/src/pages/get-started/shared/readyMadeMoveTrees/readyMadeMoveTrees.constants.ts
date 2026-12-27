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

// TODO 50b2aef3 2027-02-25: replace these placeholders with the real openings.
// The best first pick for each level comes first.
export const OPENINGS: ReadyMadeMoveTree[] = [
  {
    id: 'najdorf',
    name: 'Sicilian Najdorf',
    side: Side.Black,
    levels: ['over_1500'],
    moves: parsePgn(`
      1. e4 c5 {Fight for the centre from the side.} 2. Nf3 d6 3. d4 cxd4
      4. Nxd4 Nf6 5. Nc3 a6 6. Be3 (6. Bg5 e6) 6... e5
    `),
  },
  {
    id: 'queens_gambit',
    name: "Queen's Gambit",
    side: Side.White,
    levels: ['over_1500'],
    moves: parsePgn(`
      1. d4 {Take space in the centre.} d5
      2. c4 {Offer a pawn to pull theirs away from the centre.}
      e6 (2... dxc4 3. e3 Nf6 4. Bxc4) 3. Nc3 Nf6 4. Bg5 Be7 5. e3
    `),
  },
  {
    id: 'italian',
    name: 'Italian Game',
    side: Side.White,
    levels: ['new_to_chess', 'under_800', '800_to_1500'],
    moves: parsePgn(`
      1. e4 {Take space in the centre, and let your bishop out.} e5
      2. Nf3 {Bring a knight out and attack the pawn on e5.} Nc6
      3. Bc4 {Point your bishop at f7, next to their king.} Bc5
      (3... Nf6 4. d3 {They attacked e4, so protect it.} Be7
      5. O-O {Tuck your king away safely.})
      4. c3 {Get ready to push d4 and take the centre.} Nf6
      5. d3 {Protect e4. You can castle next.}
    `),
  },
  {
    id: 'london',
    name: 'London System',
    side: Side.White,
    levels: ['new_to_chess', 'under_800', '800_to_1500'],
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
    levels: ['800_to_1500', 'over_1500'],
    moves: parsePgn(`
      1. e4 c6 {Get ready to challenge the centre with d5.}
      2. d4 d5 {Challenge the pawn on e4 straight away.}
      3. e5 (3. exd5 cxd5 4. Bd3 Nc6)
      3... Bf5 {Bring your bishop out before you play e6.} 4. Nf3 e6
    `),
  },
];

export const ENDGAMES: ReadyMadeMoveTree[] = [
  {
    id: 'king_and_pawn',
    name: 'King and pawn v king',
    side: Side.White,
    levels: ['new_to_chess', 'under_800', '800_to_1500'],
    startFen: '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1',
    moves: parsePgn(`
      1. Ke6 {The king goes in front of its pawn. The kings now face each other
        with Black to move, so Black has to step aside.}
      Kd8
        (1... Kf8 2. Kd7 {Black went right, so go left. The king now guards the
          pawn's path.}
        Kf7 3. e5 {Now the pawn can run.}
        Kg6 4. e6 Kf6 5. e7 Kf7 6. e8=Q+ {The king on d7 protects the new
          queen.})
      2. Kf7 {Black went left, so go right. The king now guards the pawn's
        path.}
      Kd7 3. e5 {Now the pawn can run.}
      Kd8 4. e6 Kc7 5. e7 Kd7 6. e8=Q+ {The king on f7 protects the new queen.}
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
      1. Qd5+ {Bring the queen closer with checks, so Black never has time to
        promote.}
      Kc2
        (1... Ke1 {Black blocks their own pawn.}
        2. Kf4 {So there's time to bring the king closer.}
        Kf2 3. Qd2 {Pins the pawn to the king.}
        Kf1 4. Kf3 {Black can promote, but it's too late.}
        e1=Q 5. Qg2#)
      2. Qe4+ Kd2 3. Qd4+ Kc2 4. Qe3 {Attacks the pawn, so the king has to
        defend it.}
      Kd1 5. Qd3+ {The key check: Black must block the pawn or lose it.}
      Ke1
        (5... Kc1 6. Qxe2 {The pawn is lost, and queen v king is an easy win.})
      6. Kf4 {The pawn can't move, so bring the king closer. If the king starts
        further away, repeat the checks to win it more moves.}
      Kf2 7. Qd2 {Pins the pawn to the king.}
      Kf1 8. Kf3 {Black can promote, but it's too late.}
      e1=Q 9. Qg2# {This works against a b, d, e or g-pawn. An a, c, f or h-pawn
        often draws.}
    `),
  },
  {
    id: 'lucena',
    name: 'Rook and pawn v rook: winning (Lucena)',
    side: Side.White,
    levels: ['over_1500'],
    startFen: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1',
    moves: parsePgn(`
      1. Rd1+ {Pushes the black king further from the pawn.}
      Ke7
        (1... Kc6 2. Kc8 {The king steps out, and the pawn is ready to promote.}
        Rb2 3. b8=Q Rxb8+ 4. Kxb8 {Black had to give up the rook for the pawn,
          and rook v king is an easy win.})
      2. Rd4 {Building the bridge: from here the rook can block checks later.}
      Ra1 3. Kc7 Rc1+ 4. Kb6 Rb1+ 5. Kc6 {The king walks towards the black
        rook, until White's rook can block a check.}
      Rc1+
        (5... Rb2 6. Rd5 {Black stopped checking, so the rook heads for b5 to
          block the b-file.}
        Rc2+ 7. Rc5 {The bridge again, one rank higher.}
        Rxc5+ 8. Kxc5 Kd7 9. b8=Q)
      6. Kb5 Rb1+ 7. Rb4 {The bridge is complete: the rook blocks the last
        check, and the pawn promotes.}
      Rxb4+ 8. Kxb4 Kd7 9. b8=Q
    `),
  },
];
