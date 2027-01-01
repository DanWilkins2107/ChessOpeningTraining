import type { ReactNode } from 'react';
import { ConfirmDelete } from '../../../../../../../../../../shared/ConfirmDelete/ConfirmDelete';
import { RenameMoveTreeForm } from '../../../../../../../../../../shared/RenameMoveTreeForm/RenameMoveTreeForm';
import type { MoveTreeSummary } from '../../../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import type { RowEdit } from '../../../../../../../../../../shared/RowEdit/RowEdit';

type MoveTreeRowEditorProps = {
  editing?: RowEdit;
  moveTree: MoveTreeSummary;
  onRenamedOrDeleted: () => Promise<unknown>;
  onClose: () => void;
  // The move tree's row, shown when it isn't being edited.
  children: ReactNode;
};

export function MoveTreeRowEditor({
  editing,
  moveTree: { id, name, side },
  onRenamedOrDeleted,
  onClose,
  children,
}: MoveTreeRowEditorProps) {
  if (editing === 'rename') {
    return (
      <RenameMoveTreeForm
        id={id}
        name={name}
        side={side}
        onRenamed={onRenamedOrDeleted}
        onClose={onClose}
      />
    );
  }
  if (editing === 'delete') {
    return (
      <ConfirmDelete
        table="move_trees"
        id={id}
        name={name}
        onDeleted={onRenamedOrDeleted}
        onClose={onClose}
      />
    );
  }
  return children;
}
