// fallow-ignore-file unused-file -- b91f8908 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Side } from '../../shared/Side/Side';

// How well a move is known, folded from its training events by get_confidences.
export type Confidence = {
  side: Side;
  position: string;
  san: string;
  confidence: number;
};
