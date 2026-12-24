import type { ReactNode } from 'react';
import './RepertoireHeader.css';

export function RepertoireHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="repertoire-header">
      <h2 className="repertoire-header-title">Repertoire</h2>
      <div className="repertoire-header-actions">{children}</div>
    </header>
  );
}
