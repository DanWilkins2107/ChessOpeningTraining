import type { Confidence } from './Confidence';
import { Side } from '../Side/Side';
import { START_KEY } from '../../tests-shared/startPosition';

export const buildConfidence = (
  overrides: Partial<Confidence> = {},
): Confidence => ({
  side: Side.White,
  position: START_KEY,
  san: 'e4',
  confidence: 1,
  ...overrides,
});
