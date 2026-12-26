import type { ReactNode } from 'react';
import { FolderTile } from '../FolderTile/FolderTile';
import { PawnTile } from '../PawnTile/PawnTile';
import './EmptyRepertoireCard.css';

export function EmptyRepertoireCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="empty-repertoire-card">
      <div className="empty-repertoire-card-tiles" aria-hidden="true">
        <FolderTile large />
        <PawnTile side="white" large />
      </div>
      <h2 className="empty-repertoire-card-title">{title}</h2>
      <div className="empty-repertoire-card-actions">{children}</div>
    </div>
  );
}
