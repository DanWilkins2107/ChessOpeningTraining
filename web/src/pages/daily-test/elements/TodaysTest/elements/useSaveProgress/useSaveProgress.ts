import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dailyTestQuery } from '../../../../../../shared/dailyTestQuery/dailyTestQuery';
import { toDailyTestState } from '../../../../../../shared/toDailyTestState/toDailyTestState';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../supabase';
import type { SavedProgress } from '../../shared/SavedProgress/SavedProgress';
import { todaysTestKey } from '../../shared/todaysTestKey/todaysTestKey';

async function saveProgress(
  day: string,
  { line_index, move_index, results }: SavedProgress,
) {
  const { error } = await supabase
    .from('daily_tests')
    .update({ line_index, move_index, results })
    .eq('day', day);
  if (error) throw error;
}

export function useSaveProgress(day: string) {
  const userId = useAuthenticatedUser().id;
  const queryClient = useQueryClient();
  // Stays on through a retry, so play resumes only once a save succeeds.
  const [saveFailed, setSaveFailed] = useState(false);
  const key = todaysTestKey(userId, day);
  const { mutate, isPending, variables } = useMutation({
    mutationKey: key,
    // One at a time, so an older save can't land on top of a newer one.
    scope: { id: key.join() },
    // Fail while offline, rather than pausing unseen until back online.
    networkMode: 'always',
    mutationFn: (progress: SavedProgress) => saveProgress(day, progress),
    onError: () => setSaveFailed(true),
    onSuccess: async (_, { line_index }) => {
      setSaveFailed(false);
      const { queryKey } = dailyTestQuery(userId, day);
      // A refetch already under way could land without this answer and undo it.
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
      ? // Only a save can fail, so there is one to send again. Each holds all the progress.
        { busy: isPending, onRetry: () => mutate(variables!) }
      : undefined,
  };
}
