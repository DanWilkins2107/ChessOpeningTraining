import type { TrainingEvent } from './trainingEvent.ts';

// Only the user's own moves count as trained; the position says whose turn it is.
export const isOwnMove = ({
  position,
  side,
}: Pick<TrainingEvent, 'position' | 'side'>) =>
  position.split(' ')[1] === side[0];
