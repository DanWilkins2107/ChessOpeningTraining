import type { ExercisePlay } from '../../../../../../../../../../shared/ExercisePlay/ExercisePlay';

export const askingOrComplete = (play: ExercisePlay) =>
  play.toPlay.length > 0 ? 'asking' : 'complete';
