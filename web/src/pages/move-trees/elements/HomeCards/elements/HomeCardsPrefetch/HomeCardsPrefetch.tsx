import type { ReactNode } from 'react';
import { usePrefetchQuery } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { dailyTestQuery } from '../../../../../../shared/dailyTestQuery/dailyTestQuery';
import { localDay } from '../../../../../../shared/localDay/localDay';
import { trainingProgressQuery } from '../../shared/trainingProgressQuery/trainingProgressQuery';

export function HomeCardsPrefetch({ children }: { children: ReactNode }) {
  const userId = useAuthenticatedUser().id;
  const today = localDay(new Date());
  // Both fetches start before either card suspends, so they run in parallel.
  usePrefetchQuery(trainingProgressQuery(userId, today));
  usePrefetchQuery(dailyTestQuery(userId, today));
  return children;
}
