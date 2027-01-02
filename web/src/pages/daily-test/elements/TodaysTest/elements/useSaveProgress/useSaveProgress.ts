import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dailyTestQuery } from '../../../../../../shared/dailyTestQuery/dailyTestQuery';
import { toDailyTestState } from '../../../../../../shared/toDailyTestState/toDailyTestState';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import type { SavedProgress } from '../../shared/SavedProgress/SavedProgress';
import { todaysTestKey } from '../../shared/todaysTestKey/todaysTestKey';
import { saveProgress } from './elements/saveProgress/saveProgress';

export function useSaveProgress(day: string) {
  const userId = useAuthenticatedUser().id;
  const queryClient = useQueryClient();
  const [saveFailed, setSaveFailed] = useState(false);
  const key = todaysTestKey(userId, day);
  const { mutate, isPending, variables } = useMutation({
    mutationKey: key,
    scope: { id: key.join() },
    networkMode: 'always',
    mutationFn: (progress: SavedProgress) => saveProgress(day, progress),
    onError: () => setSaveFailed(true),
    onSuccess: async (_, { line_index }) => {
      setSaveFailed(false);
      const { queryKey } = dailyTestQuery(userId, day);
      await queryClient.cancelQueries({ queryKey });
      queryClient.setQueryData(
        queryKey,
        toDailyTestState({ line_index, score: null }),
      );
    },
  });

  return {
    save: mutate,
    saveFailure: saveFailed
      ? { busy: isPending, onRetry: () => mutate(variables!) }
      : undefined,
  };
}
