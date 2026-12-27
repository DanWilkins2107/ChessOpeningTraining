import type { ReactNode } from 'react';
import { ConfirmDeleteFolder } from './elements/ConfirmDeleteFolder/ConfirmDeleteFolder';
import { folderContents } from './elements/folderContents/folderContents';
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
  onSaved: () => Promise<unknown>;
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
  onSaved,
  onClose,
  children,
}: FolderEditorProps) {
  if (editing === 'rename') {
    return (
      <RenameFolderForm
        id={id}
        name={name}
        expanded={expanded}
        onRenamed={onSaved}
        onClose={onClose}
      />
    );
  }
  if (editing === 'delete') {
    return (
      <ConfirmDeleteFolder
        id={id}
        name={name}
        contents={folderContents(id, folders, moveTrees)}
        onDeleted={onSaved}
        onClose={onClose}
      />
    );
  }
  return children;
}
