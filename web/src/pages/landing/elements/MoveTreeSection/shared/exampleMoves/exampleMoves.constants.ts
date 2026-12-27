type ExampleMove = {
  san: string;
  /** Even columns are your moves, odd columns are theirs. */
  col: number;
  y: number;
  /** The index of the move before it. */
  from?: number;
};

// In the order they're added to the tree.
export const EXAMPLE_MOVES: ExampleMove[] = [
  { san: 'e4', col: 0, y: 163 },
  { san: 'e5', col: 1, y: 85, from: 0 },
  { san: 'Nf3', col: 2, y: 85, from: 1 },
  { san: 'Nc6', col: 3, y: 35, from: 2 },
  { san: 'Bc4', col: 4, y: 35, from: 3 },
  { san: 'Nf6', col: 3, y: 135, from: 2 },
  { san: 'Nxe5', col: 4, y: 135, from: 5 },
  { san: 'c5', col: 1, y: 215, from: 0 },
  { san: 'Nf3', col: 2, y: 215, from: 7 },
  { san: 'd6', col: 3, y: 215, from: 8 },
  { san: 'd4', col: 4, y: 215, from: 9 },
  { san: 'e6', col: 1, y: 290, from: 0 },
  { san: 'd4', col: 2, y: 290, from: 11 },
  { san: 'd5', col: 3, y: 290, from: 12 },
  { san: 'Nc3', col: 4, y: 290, from: 13 },
];
