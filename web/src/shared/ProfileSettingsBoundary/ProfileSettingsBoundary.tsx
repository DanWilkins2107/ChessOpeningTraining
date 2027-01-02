import type { ComponentProps } from 'react';
import { QueryErrorResetBoundary } from '@tanstack/react-query';
import { LoadBoundary } from '../LoadBoundary/LoadBoundary';

export function ProfileSettingsBoundary({
  Loading,
  LoadError,
  children,
}: ComponentProps<typeof LoadBoundary>) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => {
        reset();
        return (
          <LoadBoundary Loading={Loading} LoadError={LoadError}>
            {children}
          </LoadBoundary>
        );
      }}
    </QueryErrorResetBoundary>
  );
}
