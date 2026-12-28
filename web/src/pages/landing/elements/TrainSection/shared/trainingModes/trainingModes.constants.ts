export type DemoFrame = {
  /** The moves on the board, in order. */
  line: string;
  /** How long to show it for. */
  ms: number;
  /** Whether you got the last move right. Without it, you've yet to answer. */
  answer?: 'right' | 'wrong';
};

type TrainingMode = {
  name: string;
  text: string;
  /** Shown under the board until you answer. */
  question: string;
  /** What the board plays while the mode is open. */
  frames: DemoFrame[];
};

export const TRAINING_MODES: TrainingMode[] = [
  {
    name: 'Play your own moves',
    text: 'Play your moves until you can put them into practice in real games.',
    question: 'Play the move from your move tree.',
    frames: [
      { line: 'e4 e5 Nf3 Nc6 Bc4', ms: 1200 },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5', ms: 1500 },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3', ms: 1500, answer: 'wrong' },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5', ms: 900 },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3', ms: 1300, answer: 'right' },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6', ms: 1200 },
      {
        line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3',
        ms: 1800,
        answer: 'right',
      },
    ],
  },
  {
    name: 'Train your opponent’s moves',
    text: 'Know what your opponent should play so you know instantly when they make a mistake.',
    question: 'What does Black play here?',
    frames: [
      { line: 'e4', ms: 1300 },
      { line: 'e4 e5', ms: 1100, answer: 'right' },
      { line: 'e4 e5 Nf3', ms: 1100 },
      { line: 'e4 e5 Nf3 Nc6', ms: 1100, answer: 'right' },
      { line: 'e4 e5 Nf3 Nc6 Bc4', ms: 1100 },
      { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5', ms: 1800, answer: 'right' },
    ],
  },
  {
    name: 'Know your opponent’s options',
    text: 'Know the different options your opponent has so you can predict the ways the game might go.',
    question: 'What can Black play here?',
    frames: [
      { line: 'e4 e5 Nf3', ms: 1300 },
      { line: 'e4 e5 Nf3 Nc6', ms: 1100, answer: 'right' },
      { line: 'e4 e5 Nf3', ms: 600 },
      { line: 'e4 e5 Nf3 Nf6', ms: 1100, answer: 'right' },
      { line: 'e4 e5 Nf3', ms: 600 },
      { line: 'e4 e5 Nf3 d6', ms: 2000, answer: 'right' },
    ],
  },
];
