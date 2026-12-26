import type { ExercisePlay } from '../../../../shared/ExercisePlay/ExercisePlay';
import { normaliseStartFen } from '../../../../shared/normaliseStartFen/normaliseStartFen';
import { Side } from '../../../../shared/Side/Side';

// Stands in until training sessions pick exercises.
export const STUB_EXERCISES: ExercisePlay[] = [
  {
    type: 'line',
    side: Side.White,
    startFen: normaliseStartFen(),
    toPlay: [
      'e4 e5 Nf3 Nc6 Bc4',
      'e4 e5 Nf3 Nc6 Bc4 Bc5 c3',
      'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3',
    ].map((path) => path.split(' ')),
    done: [],
    missed: false,
  },
];
