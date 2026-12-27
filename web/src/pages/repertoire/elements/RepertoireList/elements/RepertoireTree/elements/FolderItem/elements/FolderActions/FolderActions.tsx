import type { FolderEdit } from '../../shared/FolderEdit/FolderEdit';
import type { NamedItem } from '../../../../../../shared/NamedItem/NamedItem';
import { FolderMenu } from './elements/FolderMenu/FolderMenu';
import { NewSubfolderIcon } from './shared/NewSubfolderIcon/NewSubfolderIcon';
import { PlusIcon } from '../../../../../../shared/PlusIcon/PlusIcon';
import { RepertoireAction } from '../../../../../../shared/RepertoireAction/RepertoireAction';
import './FolderActions.css';

type FolderActionsProps = {
  folderName: string;
  naming?: NamedItem;
  // What last closed, so the focus can go back to its button.
  closed?: NamedItem | FolderEdit;
  onToggle: (item: NamedItem) => void;
  onEdit: (edit: FolderEdit) => void;
};

export function FolderActions({
  folderName,
  naming,
  closed,
  onToggle,
  onEdit,
}: FolderActionsProps) {
  return (
    <div className="folder-actions">
      <RepertoireAction
        quiet
        label={`New move tree in ${folderName}`}
        expanded={naming === 'moveTree'}
        focus={closed === 'moveTree'}
        onClick={() => onToggle('moveTree')}
      >
        <PlusIcon />
      </RepertoireAction>
      <RepertoireAction
        quiet
        label={`New folder in ${folderName}`}
        expanded={naming === 'folder'}
        focus={closed === 'folder'}
        onClick={() => onToggle('folder')}
      >
        <NewSubfolderIcon />
      </RepertoireAction>
      <FolderMenu
        folderName={folderName}
        // On touch the create buttons are hidden, so the menu takes their focus.
        focus={closed !== undefined}
        onCreate={onToggle}
        onRename={() => onEdit('rename')}
        onDelete={() => onEdit('delete')}
      />
    </div>
  );
}
