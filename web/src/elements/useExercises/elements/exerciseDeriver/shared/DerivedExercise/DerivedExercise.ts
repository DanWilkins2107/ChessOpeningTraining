import type { Exercise } from '../../../../../../shared/Exercise/Exercise.ts';
import type { ExerciseStatus } from '../../../../../../shared/ExerciseStatus/ExerciseStatus.ts';

export type DerivedExercise = Exercise & { status: ExerciseStatus };
