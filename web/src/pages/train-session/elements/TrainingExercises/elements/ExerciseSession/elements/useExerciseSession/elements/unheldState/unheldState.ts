import type { ExercisePlay } from '../../../../../../../../../../shared/ExercisePlay/ExercisePlay';

export const unheldState = (play: ExercisePlay) =>
  play.toPlay.length > 0 ? 'asking' : 'complete';
