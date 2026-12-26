import type { ReactNode } from 'react';
import './DialogActions.css';

export function DialogActions({ children }: { children: ReactNode }) {
  return <div className="dialog-actions">{children}</div>;
}
