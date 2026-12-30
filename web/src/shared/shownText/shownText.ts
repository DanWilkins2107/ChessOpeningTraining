import type { TrainedMove } from '../TrainedMove/TrainedMove';

export const shownText = (shown: TrainedMove[]) => {
  const names = shown.map(({ path }) => path.at(-1)).join(', ');
  return shown.length === 1
    ? `The move was ${names}`
    : `The moves were ${names}`;
};
