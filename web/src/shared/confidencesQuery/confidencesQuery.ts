import { queryOptions } from '@tanstack/react-query';
import { CONFIDENCES_QUERY_KEY } from './confidencesQuery.constants';
import { fetchConfidences } from './elements/fetchConfidences/fetchConfidences';

export const confidencesQuery = (userId: string) =>
  queryOptions({
    queryKey: [CONFIDENCES_QUERY_KEY, userId],
    queryFn: fetchConfidences,
  });
