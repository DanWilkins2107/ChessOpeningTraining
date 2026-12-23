import { CreateFolderForm } from '../CreateFolderForm/CreateFolderForm';
import { CreateMoveTreeForm } from '../CreateMoveTreeForm/CreateMoveTreeForm';
import type { NamedItem } from '../NamedItem/NamedItem';

type CreateItemFormProps = {
  item: NamedItem;
  folderId: string | null;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateItemForm({
  item,
  folderId,
  onCreated,
  onCancel,
}: CreateItemFormProps) {
  return item === 'folder' ? (
    <CreateFolderForm
      parentId={folderId}
      onCreated={onCreated}
      onCancel={onCancel}
    />
  ) : (
    <CreateMoveTreeForm
      folderId={folderId}
      onCreated={onCreated}
      onCancel={onCancel}
    />
  );
}
