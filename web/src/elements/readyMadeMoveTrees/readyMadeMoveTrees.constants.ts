// fallow-ignore-file unused-file -- 58d97b81 2027-01-29 landed ahead of onboarding's move tree picker (58d97b81), its first consumer.
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import type { Side } from '../../shared/Side/Side';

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

export const ENDGAMES: ReadyMadeMoveTree[] = [];
