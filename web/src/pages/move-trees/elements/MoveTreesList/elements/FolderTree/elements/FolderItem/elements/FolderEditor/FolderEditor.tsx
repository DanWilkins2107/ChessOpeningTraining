import type { ReactNode } from 'react';
import { ConfirmDelete } from '../../../../../../../../../../shared/ConfirmDelete/ConfirmDelete';
import { describeFolderContents } from './elements/describeFolderContents/describeFolderContents';
import { RenameFolderForm } from './elements/RenameFolderForm/RenameFolderForm';
import type { MoveTreeFolder } from '../../../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import type { RowEdit } from '../../../../../../../../../../shared/RowEdit/RowEdit';

type FolderEditorProps = {
  editing?: RowEdit;
  folder: MoveTreeFolder;
  folders: MoveTreeFolder[];
  moveTrees: MoveTreeSummary[];
  expanded: boolean;
  onRenamedOrDeleted: () => Promise<unknown>;
  onClose: () => void;
  // The folder's row, shown when it isn't being edited.
  children: ReactNode;
};

export function FolderEditor({
  editing,
  folder: { id, name },
  folders,
  moveTrees,
  expanded,
  onRenamedOrDeleted,
  onClose,
  children,
}: FolderEditorProps) {
  if (editing === 'rename') {
    return (
      <RenameFolderForm
        id={id}
        name={name}
        expanded={expanded}
        onRenamed={onRenamedOrDeleted}
        onClose={onClose}
      />
    );
  }
  if (editing === 'delete') {
    return (
      <ConfirmDelete
        table="folders"
        id={id}
        name={name}
        contents={describeFolderContents(id, folders, moveTrees)}
        onDeleted={onRenamedOrDeleted}
        onClose={onClose}
      />
    );
  }
  return children;
}
