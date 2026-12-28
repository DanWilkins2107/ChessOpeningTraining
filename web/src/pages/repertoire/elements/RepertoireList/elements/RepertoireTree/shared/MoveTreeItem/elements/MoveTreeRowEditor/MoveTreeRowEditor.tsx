import type { ReactNode } from 'react';
import { ConfirmDelete } from '../../../ConfirmDelete/ConfirmDelete';
import { RenameMoveTreeForm } from '../../../../../../../../../../shared/RenameMoveTreeForm/RenameMoveTreeForm';
import type { RepertoireMoveTree } from '../../../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import type { RowEdit } from '../../../RowEdit/RowEdit';

type MoveTreeRowEditorProps = {
  editing?: RowEdit;
  moveTree: RepertoireMoveTree;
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
