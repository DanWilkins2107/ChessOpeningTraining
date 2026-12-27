import type { ExercisePlay } from '../../../../../../../../shared/ExercisePlay/ExercisePlay';

export const isSplit = ({ type }: ExercisePlay) =>
  type === 'split' || type === 'ownSplit';
