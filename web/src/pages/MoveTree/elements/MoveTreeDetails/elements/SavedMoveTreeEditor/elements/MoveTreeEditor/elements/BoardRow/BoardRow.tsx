import type { ReactNode } from 'react';
import './BoardRow.css';

type BoardRowProps = { children: ReactNode };

export function BoardRow({ children }: BoardRowProps) {
  return (
    <div className="board-row">
      <div className="board-row-squares">{children}</div>
    </div>
  );
}
