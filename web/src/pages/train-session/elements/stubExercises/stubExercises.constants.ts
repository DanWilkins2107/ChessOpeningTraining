import type { ExercisePlay } from '../../../../shared/ExercisePlay/ExercisePlay';
import { normaliseStartFen } from '../../../../shared/normaliseStartFen/normaliseStartFen';
import { Side } from '../../../../shared/Side/Side';

const exercise = (
  type: ExercisePlay['type'],
  toPlay: string[],
): ExercisePlay => ({
  type,
  side: Side.White,
  startFen: normaliseStartFen(),
  toPlay: toPlay.map((path) => path.split(' ')),
  done: [],
  missed: false,
});

// Stands in until training sessions pick exercises.
export const STUB_EXERCISES: ExercisePlay[] = [
  exercise('line', [
    'e4 e5 Nf3 Nc6 Bc4',
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3',
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3',
  ]),
  exercise('split', ['e4 e5 Nf3 Nc6', 'e4 e5 Nf3 Nf6', 'e4 e5 Nf3 d6']),
  exercise('ownSplit', [
    'e4 e5 Nf3 Nc6 Bb5',
    'e4 e5 Nf3 Nc6 Bc4',
    'e4 e5 Nf3 Nc6 d4',
  ]),
];
