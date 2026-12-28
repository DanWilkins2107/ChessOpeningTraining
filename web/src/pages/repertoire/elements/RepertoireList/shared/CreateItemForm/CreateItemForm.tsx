import type { Ref } from 'react';
import { CreateFolderForm } from './elements/CreateFolderForm/CreateFolderForm';
import { CreateMoveTreeForm } from './elements/CreateMoveTreeForm/CreateMoveTreeForm';
import type { NamedItem } from '../NamedItem/NamedItem';
import type { RepertoireFolder } from '../../../../../../shared/RepertoireFolder/RepertoireFolder';

type CreateItemFormProps = {
  // Shows nothing without one.
  item: NamedItem | undefined;
  // Where it's created. Null is the top level.
  folder: Pick<RepertoireFolder, 'id' | 'name'> | null;
  modal?: boolean;
  nameRef?: Ref<HTMLInputElement>;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateItemForm({
  item,
  folder,
  modal = false,
  nameRef,
  onCreated,
  onCancel,
}: CreateItemFormProps) {
  if (!item) return null;
  return item === 'folder' ? (
    <CreateFolderForm
      folder={folder}
      modal={modal}
      nameRef={nameRef}
      onCreated={onCreated}
      onCancel={onCancel}
    />
  ) : (
    <CreateMoveTreeForm
      folder={folder}
      modal={modal}
      nameRef={nameRef}
      onCreated={onCreated}
      onCancel={onCancel}
    />
  );
}
