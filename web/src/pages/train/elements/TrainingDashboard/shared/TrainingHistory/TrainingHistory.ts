export type TrainingHistory = {
  // One a day, oldest first, ending today.
  moves: number[];
  // One a day, as above. null: no test finished that day.
  scores: (number | null)[];
  // null: no moves trained.
  accuracy: number | null;
  streakDays: number;
};
