import { createElement, Suspense } from 'react';
import type { ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import type { QueryClient } from '@tanstack/react-query';

// A renderHook wrapper for hooks that suspend while their queries load.
export const queryWrapper =
  (client: QueryClient) =>
  ({ children }: { children: ReactNode }) =>
    createElement(
      QueryClientProvider,
      { client },
      createElement(Suspense, null, children),
    );
