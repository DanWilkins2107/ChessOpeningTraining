import { Children } from 'react';
import type { ReactNode } from 'react';
import { EmptyFolder } from './elements/EmptyFolder/EmptyFolder';
import './FolderChildren.css';

export function FolderChildren({
  id,
  folderId,
  children,
}: {
  id: string;
  folderId: string;
  children?: ReactNode;
}) {
  return (
    <ul id={id} className="folder-children">
      {Children.toArray(children).length === 0 ? (
        <EmptyFolder folderId={folderId} />
      ) : (
        children
      )}
    </ul>
  );
}
