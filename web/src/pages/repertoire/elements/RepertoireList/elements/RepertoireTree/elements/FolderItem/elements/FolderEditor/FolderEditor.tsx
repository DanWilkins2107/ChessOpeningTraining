import type { ReactNode } from 'react';
import { ConfirmDeleteFolder } from './elements/ConfirmDeleteFolder/ConfirmDeleteFolder';
import { describeFolderContents } from './elements/describeFolderContents/describeFolderContents';
import type { FolderEdit } from '../../shared/FolderEdit/FolderEdit';
import { RenameFolderForm } from './elements/RenameFolderForm/RenameFolderForm';
import type { RepertoireFolder } from '../../../../../../../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';

type FolderEditorProps = {
  editing?: FolderEdit;
  folder: RepertoireFolder;
  folders: RepertoireFolder[];
  moveTrees: RepertoireMoveTree[];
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
      <ConfirmDeleteFolder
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
