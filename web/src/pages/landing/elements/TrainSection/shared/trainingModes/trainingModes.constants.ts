export type DemoFrame = {
  /** The moves on the board, in order. */
  line: string;
  /** How long to show it for. */
  ms: number;
  /** Squares you moved to, marked by whether you got the move right. */
  rightSquares?: string[];
  wrongSquares?: string[];
};

type TrainingMode = {
  name: string;
  text: string;
  /** What the board plays while the mode is open. */
  frames: DemoFrame[];
};

export const TRAINING_MODES: TrainingMode[] = [
  {
    name: 'Play a line',
    text: 'Repeat your moves until you understand their patterns and can carry them over to real games.',
    frames: [
      { line: 'e4 e5 Nf3 Nc6 Bc4', ms: 1200 },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5', ms: 1500 },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3', ms: 1500, wrongSquares: ['c3'] },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5', ms: 900 },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3', ms: 1300, rightSquares: ['c3'] },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6', ms: 1200 },
      {
        line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3',
        ms: 1800,
        rightSquares: ['d3'],
      },
    ],
  },
  {
    name: 'Train your opponent’s moves',
    text: 'Know what your opponent should play too, so you can tell when they make a different move.',
    frames: [
      { line: 'e4', ms: 1300 },
      { line: 'e4 e5', ms: 1100, rightSquares: ['e5'] },
      { line: 'e4 e5 Nf3', ms: 1100 },
      { line: 'e4 e5 Nf3 Nc6', ms: 1100, rightSquares: ['c6'] },
      { line: 'e4 e5 Nf3 Nc6 Bc4', ms: 1100 },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5', ms: 1800, rightSquares: ['c5'] },
    ],
  },
  {
    name: 'Know your opponent’s options',
    text: 'Know how the game could go ahead of time, so it’s easier to calculate ahead when you play.',
    frames: [
      { line: 'e4 e5 Nf3', ms: 1300 },
      { line: 'e4 e5 Nf3 Nc6', ms: 1100, rightSquares: ['c6'] },
      { line: 'e4 e5 Nf3', ms: 600, rightSquares: ['c6'] },
      { line: 'e4 e5 Nf3 Nf6', ms: 1100, rightSquares: ['c6', 'f6'] },
      { line: 'e4 e5 Nf3', ms: 600, rightSquares: ['c6', 'f6'] },
      { line: 'e4 e5 Nf3 d6', ms: 2000, rightSquares: ['c6', 'f6', 'd6'] },
    ],
  },
];
