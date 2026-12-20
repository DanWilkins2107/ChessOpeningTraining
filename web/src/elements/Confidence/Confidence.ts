// fallow-ignore-file unused-file -- b91f8908 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ChosenMoveTree } from '../ChosenMoveTree/ChosenMoveTree';

// How well a move is known, folded from its training events by get_confidences.
export type Confidence = {
  side: ChosenMoveTree['side'];
  position: string;
  san: string;
  confidence: number;
};
