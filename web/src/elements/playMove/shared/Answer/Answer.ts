import type { ExercisePlay } from '../../../../shared/ExercisePlay/ExercisePlay';
import type { TrainedMove } from '../../../../shared/TrainedMove/TrainedMove';

export type Answer = {
  answer: 'right' | 'wrong' | 'repeat';
  play: ExercisePlay;
  scored: TrainedMove[];
};
