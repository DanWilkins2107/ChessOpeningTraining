export type TrainingHistory = {
  moves: number[];
  scores: (number | null)[];
  accuracy: number | null;
  streakDays: number;
};
