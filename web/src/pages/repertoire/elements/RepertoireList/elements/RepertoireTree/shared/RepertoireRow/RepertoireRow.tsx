import type { ReactNode } from 'react';
import { DragHandle } from './elements/DragHandle/DragHandle';
import type { TreeDrag } from '../TreeDrag/TreeDrag';
import './RepertoireRow.css';

type RepertoireRowProps = {
  item: TreeDrag;
  // Folders only.
  open?: boolean;
  actions: ReactNode;
  children: ReactNode;
};

export function RepertoireRow({
  item,
  open,
  actions,
  children,
}: RepertoireRowProps) {
  return (
    <div className="repertoire-row" data-open={open}>
      {children}
      <div className="repertoire-row-actions">{actions}</div>
      <DragHandle item={item} />
    </div>
  );
}
