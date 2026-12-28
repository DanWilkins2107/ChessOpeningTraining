import type { Side } from '../Side/Side.ts';

// How well a move is known, folded from its training events by get_confidences.
export type Confidence = {
  side: Side;
  position: string;
  san: string;
  confidence: number;
};
