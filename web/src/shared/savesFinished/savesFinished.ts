import { notifyManager, type QueryClient } from '@tanstack/react-query';

export const savesFinished = (client: QueryClient, mutationKey: string[]) =>
  new Promise<void>((resolve) => {
    const check = () => {
      if (client.isMutating({ mutationKey }) > 0) return;
      unsubscribe();
      resolve();
    };
    // The editor starts its next save just after the last one finishes.
    // batchCalls delays the check until then, so that save is waited for too.
    const unsubscribe = client
      .getMutationCache()
      .subscribe(notifyManager.batchCalls(check));
    check();
  });
