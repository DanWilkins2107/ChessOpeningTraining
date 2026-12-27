import type { Ref } from 'react';
import { CreateFolderForm } from './elements/CreateFolderForm/CreateFolderForm';
import { CreateMoveTreeForm } from './elements/CreateMoveTreeForm/CreateMoveTreeForm';
import { CreateItemSheet } from './elements/CreateItemSheet/CreateItemSheet';
import { useSmallScreen } from '../useSmallScreen/useSmallScreen';
import type { NamedItem } from '../NamedItem/NamedItem';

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
  const smallScreen = useSmallScreen();

  if (smallScreen)
    return (
      <CreateItemSheet
        item={item}
        folderId={folderId}
        onCreated={onCreated}
        onCancel={onCancel}
      />
    );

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
