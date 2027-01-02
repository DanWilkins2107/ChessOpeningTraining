import { notifyManager, type QueryClient } from '@tanstack/react-query';

export const savesFinished = (client: QueryClient, mutationKey: string[]) =>
  new Promise<void>((resolve) => {
    const check = () => {
      if (client.isMutating({ mutationKey }) > 0) return;
      unsubscribe();
      resolve();
    };
    const unsubscribe = client
      .getMutationCache()
      .subscribe(notifyManager.batchCalls(check));
    check();
  });
