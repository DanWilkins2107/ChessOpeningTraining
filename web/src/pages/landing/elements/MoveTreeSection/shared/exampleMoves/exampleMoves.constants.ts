type ExampleMove = {
  san: string;
  /** Even columns are your moves, odd columns are theirs. */
  col: number;
  y: number;
  /** The index of the move before it. */
  previousMoveIndex?: number;
};

// In the order they're added to the tree.
export const EXAMPLE_MOVES: ExampleMove[] = [
  { san: 'e4', col: 0, y: 163 },
  { san: 'e5', col: 1, y: 85, previousMoveIndex: 0 },
  { san: 'Nf3', col: 2, y: 85, previousMoveIndex: 1 },
  { san: 'Nc6', col: 3, y: 35, previousMoveIndex: 2 },
  { san: 'Bc4', col: 4, y: 35, previousMoveIndex: 3 },
  { san: 'Nf6', col: 3, y: 135, previousMoveIndex: 2 },
  { san: 'Nxe5', col: 4, y: 135, previousMoveIndex: 5 },
  { san: 'c5', col: 1, y: 215, previousMoveIndex: 0 },
  { san: 'Nf3', col: 2, y: 215, previousMoveIndex: 7 },
  { san: 'd6', col: 3, y: 215, previousMoveIndex: 8 },
  { san: 'd4', col: 4, y: 215, previousMoveIndex: 9 },
  { san: 'e6', col: 1, y: 290, previousMoveIndex: 0 },
  { san: 'd4', col: 2, y: 290, previousMoveIndex: 11 },
  { san: 'd5', col: 3, y: 290, previousMoveIndex: 12 },
  { san: 'Nc3', col: 4, y: 290, previousMoveIndex: 13 },
];
