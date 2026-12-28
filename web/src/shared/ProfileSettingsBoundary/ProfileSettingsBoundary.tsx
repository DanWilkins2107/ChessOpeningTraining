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
        // Several pages share the settings query, so without a reset a failure
        // on one would show on the next without trying again.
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
