import type { Side } from '../../../Side/Side';

export const confidenceKey = (side: Side, position: string, san: string) =>
  `${side} ${position} ${san}`;
