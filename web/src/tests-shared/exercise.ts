import type { Exercise } from '../elements/Exercise/Exercise';

export const exercise = (
  type: Exercise['type'],
  ...path: string[]
): Exercise => ({
  type,
  side: 'white',
  path,
});
