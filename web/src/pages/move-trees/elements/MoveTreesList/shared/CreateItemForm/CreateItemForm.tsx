import type { Ref } from 'react';
import { CreateFolderForm } from './elements/CreateFolderForm/CreateFolderForm';
import { CreateMoveTreeForm } from './elements/CreateMoveTreeForm/CreateMoveTreeForm';
import type { NamedItem } from '../NamedItem/NamedItem';
import type { MoveTreeFolder } from '../../../../../../shared/MoveTreeFolder/MoveTreeFolder';

type CreateItemFormProps = {
  // Shows nothing without one.
  item: NamedItem | undefined;
  // Null is the top level.
  parentFolder: Pick<MoveTreeFolder, 'id' | 'name'> | null;
  // These two are for a folder only: a move tree's form is always a modal.
  modal?: boolean;
  nameRef?: Ref<HTMLInputElement>;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateItemForm({
  item,
  parentFolder,
  modal = false,
  nameRef,
  onCreated,
  onCancel,
}: CreateItemFormProps) {
  if (!item) return null;
  return item === 'folder' ? (
    <CreateFolderForm
      parentFolder={parentFolder}
      modal={modal}
      nameRef={nameRef}
      onCreated={onCreated}
      onCancel={onCancel}
    />
  ) : (
    <CreateMoveTreeForm
      parentFolder={parentFolder}
      onCreated={onCreated}
      onCancel={onCancel}
    />
  );
}
