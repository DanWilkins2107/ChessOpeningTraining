import type { Side } from '../Side/Side';

export type Confidence = {
  side: Side;
  position: string;
  san: string;
  confidence: number;
};
