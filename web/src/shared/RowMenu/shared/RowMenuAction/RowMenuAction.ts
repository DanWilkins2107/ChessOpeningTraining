import type { ReactNode } from 'react';

export type RowMenuAction = {
  label: string;
  icon: ReactNode;
  variant?: 'plain' | 'danger' | 'touchOnly';
  onClick: () => void;
};
