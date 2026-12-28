import type { ReactNode } from 'react';
import './MoveTreesCard.css';

export function MoveTreesCard({ children }: { children: ReactNode }) {
  return <div className="move-trees-card">{children}</div>;
}
