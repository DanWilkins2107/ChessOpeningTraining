// fallow-ignore-file unused-file -- 58d97b81 2027-01-29 landed ahead of onboarding's move tree picker (58d97b81), its first consumer.
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { Side } from '../../shared/Side/Side';
import { parsePgn } from './elements/parsePgn/parsePgn';

// chess.com ratings.
type RatingLevel = 'under_800' | '800_to_1200' | '1200_to_1700' | 'over_1700';

// Write moves as PGN, which also pastes into any chess site. Sidelines go in
// brackets after the move they replace, and a comment right after its move.
// readyMadeMoveTreesGate checks every move is legal.
export type ReadyMadeMoveTree = {
  name: string;
  side: Side;
  levels: RatingLevel[];
  // Only for trees that don't begin at the normal start, such as endgames.
  startFen?: string;
  moves: MoveNode[];
};

export const OPENINGS: ReadyMadeMoveTree[] = [
  {
    name: 'Introduction to the Italian Game',
    side: Side.White,
    levels: ['under_800', '800_to_1200'],
    moves: parsePgn(`
      1. e4 {Takes space in the centre, and lets your queen and bishop out.} e5
      2. Nf3 {Develops a knight and attacks the e5 pawn.}
      Nc6 {Defends the e5 pawn.}
      3. Bc4 {The Italian Game. Your bishop aims at f7, which only Black's king defends.}
      Bc5
        (3... Nf6 {Attacks your e4 pawn.}
        4. d3 {Defends e4, and lets your other bishop out.}
        Be7
        5. O-O {Your king is safe, and your rook joins the game.})
      4. c3 {Prepares to push a pawn to d4.}
      Nf6 {Attacks your e4 pawn.}
      5. d3 {Defends e4. You can still play d4 later, once you've castled.}
    `),
  },
  {
    name: "Stopping Scholar's Mate",
    side: Side.Black,
    levels: ['under_800'],
    moves: parsePgn(`
      1. e4 e5
      2. Qh5 {Attacks your e5 pawn, and gets ready to attack f7.}
        (2. Bc4 {Aims at f7. White's queen may be coming next.}
        Nf6 {Stops the queen going to h5, and attacks the e4 pawn.}
        3. Qf3 {Defends e4, but your knight blocks the queen's path to f7.}
        Nc6 {Develops a knight, and defends your e5 pawn.}
        4. Ne2
        Bc5 {Now you're ready to castle.})
      Nc6 {Defends the e5 pawn.}
      3. Bc4 {Threatens Qxf7, which is checkmate.}
      g6 {Blocks the queen's path to f7, and attacks the queen.}
      4. Qf3 {Threatens checkmate on f7 again.}
      Nf6 {Blocks the queen again, and develops a knight.}
      5. Ne2
        (5. g4 {Wants to push to g5 and chase your knight away.}
        Nd4 {Attacks the queen, and the c2 pawn too.}
        6. Qd1 {The queen has gone all the way home.}
        d5 {Takes over the centre. You're ahead in development.})
      Bg7 {The threat is over, and you're ready to castle.}
    `),
  },
  {
    name: 'Introduction to the Caro-Kann',
    side: Side.Black,
    levels: ['800_to_1200', '1200_to_1700', 'over_1700'],
    moves: parsePgn(`
      1. e4
      c6 {The Caro-Kann. You'll play d5 next, with this pawn supporting it.}
      2. d4
      d5 {Attacks the e4 pawn, so White has to decide what to do with it.}
      3. Nc3 {Defends e4.}
        (3. e5 {The Advance Variation. White takes space.}
        Bf5 {Gets your bishop out before e6 shuts it in.}
        4. Nf3
        e6 {Supports d5, and lets your other bishop out.}
        5. Be2
        c5 {Attacks White's centre at its base, the d4 pawn.}
        6. O-O
        Nc6 {Adds pressure on d4.})
        (3. exd5 {The Exchange Variation.}
        cxd5 {Recaptures towards the centre.}
        4. Bd3 {Stops your bishop settling on f5.}
        Nc6 {Attacks the d4 pawn.}
        5. c3
        Nf6 {Develops, and controls e4.}
        6. Bf4
        Bg4 {Gets your bishop out before you play e6.})
      dxe4
      4. Nxe4
      Bf5 {The Classical Variation. Develops your bishop and attacks the knight.}
      5. Ng3 {Moves the knight to safety, and attacks your bishop.}
      Bg6 {Keeps the bishop on its strong diagonal.}
      6. Nf3
      Nd7 {Stops White's knight jumping to e5, and prepares Ngf6.}
    `),
  },
  {
    name: "Introduction to the Queen's Gambit",
    side: Side.White,
    levels: ['1200_to_1700', 'over_1700'],
    moves: parsePgn(`
      1. d4 d5
      2. c4 {The Queen's Gambit. Offers a pawn to pull Black's d5 pawn off the centre.}
      e6 {The Queen's Gambit Declined. Solid, but it shuts in the c8 bishop.}
        (2... dxc4 {The Queen's Gambit Accepted. Black can't easily keep the pawn.}
        3. Nf3 {Develops, and stops Black playing e5.}
        Nf6
        4. e3 {Attacks the c4 pawn with your bishop.}
        e6
        5. Bxc4 {You've won the pawn back, with a good bishop.}
        c5 {Attacks your centre.}
        6. O-O
        a6 {Prepares b5, to chase your bishop.}
        7. Bb3 {Steps back early, so b5 no longer gains time.}
        Nc6
        8. Nc3 {All your minor pieces but one are out. Next, look to push e4.})
        (2... c6 {The Slav. Supports d5 and keeps the c8 bishop free.}
        3. Nf3
        Nf6
        4. Nc3 {Adds pressure on d5.}
        dxc4 {Now Black threatens to hold the pawn with b5.}
        5. a4 {Stops b5, so you can win the pawn back.}
        Bf5 {Makes it harder for you to play e4.}
        6. e3 {Attacks the c4 pawn with your bishop.}
        e6
        7. Bxc4
        Bb4 {Pins your knight, to control e4.}
        8. O-O {Your king is safe. Next, look to push e4.})
      3. Nc3 {Adds pressure on d5.}
      Nf6
      4. Bg5 {Pins the knight that defends d5.}
      Be7 {Breaks the pin.}
      5. e3 {Supports your centre, and lets your other bishop out.}
      O-O
      6. Nf3
      Nbd7
      7. Rc1 {Puts your rook on the c-file, which often opens up later.}
      c6
      8. Bd3 {Completes your development. You're ready to castle.}
    `),
  },
];

export const ENDGAMES: ReadyMadeMoveTree[] = [];
