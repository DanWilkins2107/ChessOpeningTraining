import { z } from '../../../../../../../../../../../../z';

export const trainingHistorySchema = z.object({
  moves_trained_by_day: z.array(z.int()),
  daily_test_scores: z.array(z.int().nullable()),
  accuracy: z.int().nullable(),
  streak_days: z.int(),
});
