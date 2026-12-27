import type { ExercisePlay } from '../../../../shared/ExercisePlay/ExercisePlay';
import { normaliseStartFen } from '../../../../shared/normaliseStartFen/normaliseStartFen';
import { Side } from '../../../../shared/Side/Side';

const buildStubExercise = (
  type: ExercisePlay['type'],
  side: Side,
  toPlay: string[],
): ExercisePlay => ({
  type,
  side,
  startFen: normaliseStartFen(),
  toPlay: toPlay.map((path) => path.split(' ')),
  done: [],
  missed: false,
});

// TODO bb2ed448 2027-02-25: replace with exercises picked from the user's move trees.
export const STUB_EXERCISES: ExercisePlay[] = [
  buildStubExercise('line', Side.White, [
    'e4 e5 Nf3 Nc6 Bc4',
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3',
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3',
  ]),
  buildStubExercise('otherColour', Side.Black, [
    'e4 c6 d4 d5 e5',
    'e4 c6 d4 d5 e5 Bf5 Nf3',
    'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2',
  ]),
  buildStubExercise('split', Side.White, [
    'e4 e5 Nf3 Nc6',
    'e4 e5 Nf3 Nf6',
    'e4 e5 Nf3 d6',
  ]),
  buildStubExercise('ownSplit', Side.White, [
    'e4 e5 Nf3 Nc6 Bb5',
    'e4 e5 Nf3 Nc6 Bc4',
    'e4 e5 Nf3 Nc6 d4',
  ]),
];
