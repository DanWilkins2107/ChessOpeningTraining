// fallow-ignore-file unused-file -- c9404aac 2027-01-29 landed ahead of daily test completion (c9404aac), its first consumer.
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import {
  OTHER_COLOUR_WEIGHT_MULTIPLIER,
  SPLIT_MOVE_WEIGHT,
  WEIGHT_GROWTH_PER_MOVE,
} from './questionWeight.constants';

export function questionWeight(
  type: Exercise['type'],
  moveIndex: number,
): number {
  if (type === 'split' || type === 'ownSplit') return SPLIT_MOVE_WEIGHT;
  const lineMoveWeight = WEIGHT_GROWTH_PER_MOVE ** moveIndex;
  return type === 'otherColour'
    ? OTHER_COLOUR_WEIGHT_MULTIPLIER * lineMoveWeight
    : lineMoveWeight;
}
