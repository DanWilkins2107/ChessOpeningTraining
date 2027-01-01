import type { ReactNode } from 'react';

export type RowMenuAction = {
  label: string;
  icon: ReactNode;
  variant?: 'plain' | 'danger' | 'touch';
  onClick: () => void;
};
