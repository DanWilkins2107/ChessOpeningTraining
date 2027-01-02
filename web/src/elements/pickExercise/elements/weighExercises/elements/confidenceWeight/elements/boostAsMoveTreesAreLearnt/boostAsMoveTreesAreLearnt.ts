import { MAX_BOOST } from '../../confidenceWeight.constants';

export const boostAsMoveTreesAreLearnt = (moveTreesConfidence: number) =>
  MAX_BOOST * moveTreesConfidence;
