import type { LineFeedbackProps } from '../../../../../../../../../../shared/LineFeedback/LineFeedback';
import type { TrainedMove } from '../../../../../../../../../../shared/TrainedMove/TrainedMove';

export const resultFeedback = (
  heading: string,
  results: TrainedMove[],
): LineFeedbackProps => {
  const right = results.filter(({ correct }) => correct).length;
  return {
    tone: right === results.length ? 'right' : 'idle',
    text: `${heading}: ${right} of ${results.length} right`,
  };
};
