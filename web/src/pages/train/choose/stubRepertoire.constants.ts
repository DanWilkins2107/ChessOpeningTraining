import { Side } from '../../../shared/Side/Side';

export type TrainableTree = {
  id: string;
  name: string;
  side: Side;
  folder: string | null;
  // Percent, or null when it's never been trained.
  confidence: number | null;
};

const tree = (
  name: string,
  side: Side,
  folder: string | null,
  confidence: number | null,
): TrainableTree => ({ id: name, name, side, folder, confidence });

// Stub data until the page reads the user's real trees.
export const STUB_FOLDERS = ['Italian Game', 'Sicilian Defence', 'Gambits'];

export const STUB_TREES: TrainableTree[] = [
  tree('Giuoco Piano', Side.White, 'Italian Game', 82),
  tree('Evans Gambit', Side.White, 'Italian Game', 46),
  tree('Two Knights Defence', Side.White, 'Italian Game', 61),
  tree('Hungarian Defence', Side.White, 'Italian Game', 70),
  tree('Najdorf', Side.Black, 'Sicilian Defence', 35),
  tree('Accelerated Dragon', Side.Black, 'Sicilian Defence', null),
  tree('London System', Side.White, null, 74),
  tree('Caro-Kann Advance', Side.Black, null, 58),
  tree("Queen's Gambit Declined", Side.Black, null, 20),
  tree('Scotch Game', Side.White, null, null),
  tree("King's Gambit", Side.White, 'Gambits', 52),
  tree('Benko Gambit', Side.Black, 'Gambits', 28),
];
