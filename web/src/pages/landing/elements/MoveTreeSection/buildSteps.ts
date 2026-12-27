type Move = {
  san: string;
  col: number;
  y: number;
  from?: number;
};

// Even columns are your moves, odd columns are theirs. In the order they're added.
export const MOVES: Move[] = [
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

export type Step = {
  /** The move the board is at. */
  at: number;
  /** How many moves are in the tree. */
  count: number;
  text: string;
  yours: boolean;
  ms: number;
};

export const isYours = (move: Move) => move.col % 2 === 0;

/** The indexes of the moves leading to this one, itself last. */
export function pathTo(index: number): number[] {
  const { from } = MOVES[index];
  return from === undefined ? [index] : [...pathTo(from), index];
}

export const STEPS: Step[] = MOVES.flatMap((move, i) => {
  // Starts slowly enough to follow, then picks up.
  const pace = i < 5 ? 1 : 0.7;
  const yours = isYours(move);
  const steps: Step[] = [];
  // Another reply to an earlier move: go back to that move first.
  if (move.from !== undefined && move.from !== i - 1) {
    steps.push({
      at: move.from,
      count: i,
      text: `What if they play ${move.san}?`,
      yours: false,
      ms: 1300,
    });
  }
  const who = i === 0 ? 'You play' : yours ? 'You answer' : 'They play';
  steps.push({
    at: i,
    count: i + 1,
    text: `${who} ${move.san}`,
    yours,
    ms: (yours ? 1200 : 900) * pace,
  });
  return steps;
}).concat({
  at: MOVES.length - 1,
  count: MOVES.length,
  text: 'You’ve got an answer to each one',
  yours: true,
  ms: 0,
});
