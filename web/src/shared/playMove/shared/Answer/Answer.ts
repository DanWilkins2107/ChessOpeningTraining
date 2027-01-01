import type { ExercisePlay } from '../../../ExercisePlay/ExercisePlay';
import type { TrainedMove } from '../../../TrainedMove/TrainedMove';

export type Answer = {
  answer: 'right' | 'wrong' | 'repeat';
  play: ExercisePlay;
  scored: TrainedMove[];
};
