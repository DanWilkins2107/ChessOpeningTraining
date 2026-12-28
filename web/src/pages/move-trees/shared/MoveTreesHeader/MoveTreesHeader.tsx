import type { ReactNode } from 'react';
import './MoveTreesHeader.css';

export function MoveTreesHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="move-trees-header">
      <h2 className="move-trees-header-title">Move trees</h2>
      <div className="move-trees-header-actions">{children}</div>
    </header>
  );
}
