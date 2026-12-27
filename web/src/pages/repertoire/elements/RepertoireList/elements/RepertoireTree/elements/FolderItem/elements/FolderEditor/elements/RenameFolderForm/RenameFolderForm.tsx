import { FolderChevron } from '../../../../../../../../../../../../shared/FolderChevron/FolderChevron';
import { FolderTile } from '../../../../../../../../../../../../shared/FolderTile/FolderTile';
import { RenameForm } from '../../../../../../../../../../../../shared/RenameForm/RenameForm';
import './RenameFolderForm.css';

type RenameFolderFormProps = {
  id: string;
  name: string;
  expanded: boolean;
  onRenamed: () => Promise<unknown>;
  onClose: () => void;
};

export function RenameFolderForm({
  id,
  name,
  expanded,
  onRenamed,
  onClose,
}: RenameFolderFormProps) {
  return (
    <RenameForm
      table="folders"
      id={id}
      name={name}
      onRenamed={onRenamed}
      onClose={onClose}
    >
      <span className="rename-folder-lead">
        <FolderChevron open={expanded} />
        <FolderTile />
      </span>
    </RenameForm>
  );
}
