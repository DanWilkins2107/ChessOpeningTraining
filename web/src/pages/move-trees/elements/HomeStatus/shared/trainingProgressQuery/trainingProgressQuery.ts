import { queryOptions } from '@tanstack/react-query';
import { fetchLastTrainingDay } from './elements/fetchLastTrainingDay/fetchLastTrainingDay';
import { TRAINING_PROGRESS_QUERY_KEY } from './trainingProgressQuery.constants';

export const trainingProgressQuery = (userId: string, today: string) =>
  queryOptions({
    queryKey: [TRAINING_PROGRESS_QUERY_KEY, userId, today],
    queryFn: () => fetchLastTrainingDay(today),
  });
