// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Confidence } from '../../../../shared/Confidence/Confidence';
import { maxConfidence } from '../../../../shared/maxConfidence/maxConfidence';
import { whoseMove } from '../../../../shared/whoseMove/whoseMove';
import type { TrainingEvent } from '../../shared/trainingEvent/trainingEvent';

// Folds one more event into the confidences, as get_confidences does on the server
// (supabase/schemas/functions/get_confidences.sql): +1 right, -1 wrong, kept between 0 and the move's max.
export function addTrainingResult(
  confidences: Confidence[],
  event: TrainingEvent,
): Confidence[] {
  const { side, position, san } = event;
  const isMove = (found: Confidence) =>
    found.side === side && found.position === position && found.san === san;
  const current = confidences.find(isMove)?.confidence ?? 0;
  const confidence = Math.min(
    maxConfidence(whoseMove(side, position, 0)),
    Math.max(0, current + (event.correct ? 1 : -1)),
  );
  return [
    ...confidences.filter((found) => !isMove(found)),
    { side, position, san, confidence },
  ];
}
