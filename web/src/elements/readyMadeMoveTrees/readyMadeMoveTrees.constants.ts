// fallow-ignore-file unused-file -- 58d97b81 2027-01-29 landed ahead of onboarding's move tree picker (58d97b81), its first consumer.
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { Side } from '../../shared/Side/Side';
import { parsePgn } from './elements/parsePgn/parsePgn';

// chess.com ratings.
type RatingLevel = 'under_800' | '800_to_1200' | '1200_to_1700' | 'over_1700';

// Write moves as PGN, which also pastes into any chess site. Sidelines go in
// brackets after the move they replace, and a comment right after its move:
//   {
//     name: 'Italian Game',
//     side: Side.White,
//     levels: ['under_800'],
//     moves: parsePgn(`
//       1. e4 {Takes the centre} e5 (1... c5 2. Nf3) 2. Nf3 Nc6 3. Bc4
//     `),
//   }
// readyMadeMoveTreesGate checks every move is legal.
export type ReadyMadeMoveTree = {
  name: string;
  side: Side;
  levels: RatingLevel[];
  // Only for trees that don't begin at the normal start, such as endgames.
  startFen?: string;
  moves: MoveNode[];
};

export const OPENINGS: ReadyMadeMoveTree[] = [];

export const ENDGAMES: ReadyMadeMoveTree[] = [
  {
    name: 'King and pawn v king',
    side: Side.White,
    levels: ['under_800', '800_to_1200'],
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
    name: 'Queen v pawn about to promote',
    side: Side.White,
    levels: ['1200_to_1700'],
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
    name: 'Rook and pawn v rook: winning (Lucena)',
    side: Side.White,
    levels: ['over_1700'],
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
