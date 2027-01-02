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
  { san: 'e4', col: 0, y: 100 },
  { san: 'e5', col: 1, y: 100, previousMoveIndex: 0 },
  { san: 'Nf3', col: 2, y: 100, previousMoveIndex: 1 },
  { san: 'Nc6', col: 3, y: 40, previousMoveIndex: 2 },
  { san: 'Bc4', col: 4, y: 40, previousMoveIndex: 3 },
  { san: 'Nf6', col: 3, y: 160, previousMoveIndex: 2 },
  { san: 'Nxe5', col: 4, y: 160, previousMoveIndex: 5 },
];
