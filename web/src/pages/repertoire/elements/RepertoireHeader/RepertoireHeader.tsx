import type { ReactNode } from 'react';
import './RepertoireHeader.css';

export function RepertoireHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="repertoire-header">
      <h1>Repertoire</h1>
      {children}
    </header>
  );
}
