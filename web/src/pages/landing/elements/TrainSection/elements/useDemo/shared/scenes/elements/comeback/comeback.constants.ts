import type { DemoFrame } from '../../../../../../shared/trainingModes/trainingModes.constants';

type Comeback = {
  /** The index of the mode it belongs to. */
  mode: number;
  /** Shown instead of the mode's own text. */
  note: string;
  frames: DemoFrame[];
};

// The move missed in "Play your own moves", asked again after the other modes.
export const COMEBACK: Comeback = {
  mode: 0,
  note: 'You missed c3 last time, so here it is again. It keeps coming back until it sticks.',
  frames: [
    { line: 'e4 e5 Nf3 Nc6 Bc4', ms: 1400 },
    { line: 'e4 e5 Nf3 Nc6 Bc4 Bc5', ms: 1500 },
    {
      line: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3',
      ms: 2600,
      answer: { square: 'c3', correct: true },
    },
  ],
};
