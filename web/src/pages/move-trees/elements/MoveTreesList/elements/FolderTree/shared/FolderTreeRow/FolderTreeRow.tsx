import type { ReactNode } from 'react';
import { DragHandle } from './elements/DragHandle/DragHandle';
import type { TreeDrag } from '../TreeDrag/TreeDrag';
import './FolderTreeRow.css';

type FolderTreeRowProps = {
  item: TreeDrag;
  // Folders only.
  open?: boolean;
  actions: ReactNode;
  children: ReactNode;
};

export function FolderTreeRow({
  item,
  open,
  actions,
  children,
}: FolderTreeRowProps) {
  return (
    <div className="folder-tree-row" data-open={open}>
      {children}
      <div className="folder-tree-row-actions">{actions}</div>
      <DragHandle item={item} />
    </div>
  );
}
