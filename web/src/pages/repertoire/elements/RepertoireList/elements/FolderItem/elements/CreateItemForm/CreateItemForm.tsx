import type { Ref } from 'react';
import { CreateFolderForm } from '../../../../shared/CreateFolderForm/CreateFolderForm';
import { CreateMoveTreeForm } from './elements/CreateMoveTreeForm/CreateMoveTreeForm';
import type { NamedItem } from '../../../../shared/NamedItem/NamedItem';

type CreateItemFormProps = {
  item: NamedItem;
  folderId: string | null;
  nameRef?: Ref<HTMLInputElement>;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateItemForm({
  item,
  folderId,
  nameRef,
  onCreated,
  onCancel,
}: CreateItemFormProps) {
  return item === 'folder' ? (
    <CreateFolderForm
      parentId={folderId}
      nameRef={nameRef}
      onCreated={onCreated}
      onCancel={onCancel}
    />
  ) : (
    <CreateMoveTreeForm
      folderId={folderId}
      nameRef={nameRef}
      onCreated={onCreated}
      onCancel={onCancel}
    />
  );
}
