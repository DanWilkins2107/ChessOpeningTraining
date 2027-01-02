import type { TrainingHistory } from '../../../../shared/TrainingHistory/TrainingHistory';

export const finishedScores = ({ scores }: TrainingHistory) =>
  scores.filter((score) => score !== null);
