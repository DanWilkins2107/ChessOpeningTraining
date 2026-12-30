import type { ExercisePlay } from '../ExercisePlay/ExercisePlay';

export const isSplit = ({ type }: ExercisePlay) =>
  type === 'split' || type === 'ownSplit';
