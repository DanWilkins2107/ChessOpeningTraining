import { notifyManager, type QueryClient } from '@tanstack/react-query';

export const savesFinished = (client: QueryClient, mutationKey: string[]) =>
  new Promise<void>((resolve) => {
    const check = () => {
      if (client.isMutating({ mutationKey }) > 0) return;
      unsubscribe();
      resolve();
    };
    // batchCalls checks after a tick, by when a save queued behind the one that
    // just finished has started, so it is waited for too.
    const unsubscribe = client
      .getMutationCache()
      .subscribe(notifyManager.batchCalls(check));
    check();
  });
