import type { TrainingEvent } from './trainingEvent.ts';

export const isOwnMove = ({
  position,
  side,
}: Pick<TrainingEvent, 'position' | 'side'>) =>
  position.split(' ')[1] === side[0];
