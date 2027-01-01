import { queryOptions } from '@tanstack/react-query';
import { fetchTrainingHistory } from './elements/fetchTrainingHistory/fetchTrainingHistory';
import { TRAINING_HISTORY_QUERY_KEY } from './trainingHistoryQuery.constants';

export const trainingHistoryQuery = (userId: string, today: string) =>
  queryOptions({
    queryKey: [TRAINING_HISTORY_QUERY_KEY, userId, today],
    queryFn: () => fetchTrainingHistory(today),
  });
