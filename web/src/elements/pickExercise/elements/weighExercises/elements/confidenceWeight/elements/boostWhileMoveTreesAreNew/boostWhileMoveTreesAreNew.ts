import { MAX_BOOST } from '../../confidenceWeight.constants';

export const boostWhileMoveTreesAreNew = (moveTreesConfidence: number) =>
  MAX_BOOST * (1 - moveTreesConfidence);
