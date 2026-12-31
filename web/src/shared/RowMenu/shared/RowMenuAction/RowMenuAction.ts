import type { ReactNode } from 'react';

export type RowMenuAction = {
  label: string;
  icon: ReactNode;
  // Touch: only on touch, where the row has no button for it.
  variant?: 'plain' | 'danger' | 'touch';
  onClick: () => void;
};
