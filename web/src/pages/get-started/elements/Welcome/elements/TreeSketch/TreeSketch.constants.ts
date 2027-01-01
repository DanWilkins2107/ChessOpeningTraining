export const FIRST_MOVE_DELAY_MS = 120;
export const DELAY_BETWEEN_MOVES_MS = 180;

export const MOVES = [
  { san: 'e4', x: 40, y: 80, mine: true },
  { san: 'e5', x: 150, y: 40, previousMoveIndex: 0 },
  { san: 'c5', x: 150, y: 120, previousMoveIndex: 0 },
  { san: 'Nf3', x: 260, y: 40, previousMoveIndex: 1, mine: true },
  { san: 'Nf3', x: 260, y: 120, previousMoveIndex: 2, mine: true },
  { san: 'Nc6', x: 370, y: 18, previousMoveIndex: 3 },
  { san: 'Nf6', x: 370, y: 62, previousMoveIndex: 3 },
  { san: 'd6', x: 370, y: 120, previousMoveIndex: 4 },
];
