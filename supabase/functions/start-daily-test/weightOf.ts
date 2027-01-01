import type { Exercise } from '../../../web/src/shared/Exercise/Exercise.ts';

export const weightOf = ({ type }: Exercise) => (type === 'line' ? 2 : 1);
