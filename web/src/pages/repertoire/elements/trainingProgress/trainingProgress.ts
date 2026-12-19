const DAY_MS = 86_400_000;

export type TrainingDay = { day: string; moves_trained: number };

// lastDay is the user's latest training day on or before today.
export function trainingProgress(lastDay: TrainingDay | null, today: string) {
  if (!lastDay) return { daysSinceLastTrained: null, movesTrainedToday: 0 };
  const daysSinceLastTrained =
    (Date.parse(today) - Date.parse(lastDay.day)) / DAY_MS;
  return {
    daysSinceLastTrained,
    movesTrainedToday: daysSinceLastTrained === 0 ? lastDay.moves_trained : 0,
  };
}
