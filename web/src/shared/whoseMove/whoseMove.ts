import type { Side } from '../Side/Side';

export const whoseMove = (
  side: Side,
  startFen: string,
  movesPlayed: number,
): 'own' | 'opponent' => {
  const ownStarts = startFen.split(' ')[1] === side[0];
  return ownStarts === (movesPlayed % 2 === 0) ? 'own' : 'opponent';
};
