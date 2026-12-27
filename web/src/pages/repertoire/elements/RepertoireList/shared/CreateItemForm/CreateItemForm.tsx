import type { Ref } from 'react';
import { CreateFolderForm } from './elements/CreateFolderForm/CreateFolderForm';
import { CreateMoveTreeForm } from './elements/CreateMoveTreeForm/CreateMoveTreeForm';
import type { NamedItem } from '../NamedItem/NamedItem';
import type { RepertoireFolder } from '../../../../../../shared/RepertoireFolder/RepertoireFolder';

type CreateItemFormProps = {
  item: NamedItem;
  // Where it's created. Null is the top level.
  folder: Pick<RepertoireFolder, 'id' | 'name'> | null;
  modal: boolean;
  nameRef?: Ref<HTMLInputElement>;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateItemForm({
  item,
  folder,
  modal,
  nameRef,
  onCreated,
  onCancel,
}: CreateItemFormProps) {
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
