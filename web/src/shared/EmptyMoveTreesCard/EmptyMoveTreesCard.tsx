import type { ReactNode } from 'react';
import { FolderTile } from '../FolderTile/FolderTile';
import { PawnTile } from '../PawnTile/PawnTile';
import './EmptyMoveTreesCard.css';

export function EmptyMoveTreesCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="empty-move-trees-card">
      <div className="empty-move-trees-card-tiles" aria-hidden="true">
        <FolderTile large />
        <PawnTile side="white" large />
      </div>
      <h2 className="empty-move-trees-card-title">{title}</h2>
      <div className="empty-move-trees-card-actions">{children}</div>
    </div>
  );
}
