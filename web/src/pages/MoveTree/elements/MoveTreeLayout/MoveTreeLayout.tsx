import type { ReactNode } from 'react';
import { BoardLoading } from '../../../../shared/BoardLoading/BoardLoading';
import './MoveTreeLayout.css';

type MoveTreeLayoutProps = {
  board?: ReactNode;
  children?: ReactNode;
  // Stretch the panel to the screen's height, its last child taking what's left.
  fullHeightPanel?: boolean;
};

export function MoveTreeLayout({
  board = <BoardLoading />,
  children,
  fullHeightPanel = false,
}: MoveTreeLayoutProps) {
  return (
    <section aria-label="Move tree" className="move-tree-layout">
      <div className="move-tree-layout-board">{board}</div>
      <div
        className={
          fullHeightPanel
            ? 'move-tree-layout-panel move-tree-layout-panel--full-height'
            : 'move-tree-layout-panel'
        }
      >
        {children}
      </div>
    </section>
  );
}
