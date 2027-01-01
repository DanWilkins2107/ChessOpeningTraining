import { Children } from 'react';
import type { ReactNode } from 'react';
import { EmptyFolder } from './elements/EmptyFolder/EmptyFolder';
import './FolderChildren.css';

export function FolderChildren({
  id,
  folderId,
  showEmpty = true,
  children,
}: {
  id: string;
  folderId: string;
  showEmpty?: boolean;
  children?: ReactNode;
}) {
  return (
    <ul id={id} className="folder-children">
      {showEmpty && Children.toArray(children).length === 0 ? (
        <EmptyFolder folderId={folderId} />
      ) : (
        children
      )}
    </ul>
  );
}
