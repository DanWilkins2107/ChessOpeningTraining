// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ExercisePlay } from '../../../../shared/ExercisePlay/ExercisePlay';
import type { TrainedMove } from '../../../../shared/TrainedMove/TrainedMove';

export type Answer = {
  answer: 'right' | 'wrong' | 'repeat';
  play: ExercisePlay;
  scored: TrainedMove[];
};
