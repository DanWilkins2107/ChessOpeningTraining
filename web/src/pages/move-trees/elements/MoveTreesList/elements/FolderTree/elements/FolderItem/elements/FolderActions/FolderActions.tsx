import type { RowEdit } from '../../../../../../../../../../shared/RowEdit/RowEdit';
import type { NamedItem } from '../../../../../../shared/NamedItem/NamedItem';
import { FolderMenu } from './elements/FolderMenu/FolderMenu';
import { NewSubfolderIcon } from './shared/NewSubfolderIcon/NewSubfolderIcon';
import { PlusIcon } from '../../../../../../shared/PlusIcon/PlusIcon';
import { CreateItemButton } from '../../../../../../shared/CreateItemButton/CreateItemButton';
import './FolderActions.css';

type FolderActionsProps = {
  folderName: string;
  expanded: boolean;
  naming?: NamedItem;
  closed?: NamedItem;
  editJustClosed: boolean;
  onToggle: (item: NamedItem) => void;
  onOpenNaming: (item: NamedItem) => void;
  onEdit: (edit: RowEdit) => void;
};

export function FolderActions({
  folderName,
  expanded,
  naming,
  closed,
  editJustClosed,
  onToggle,
  onOpenNaming,
  onEdit,
}: FolderActionsProps) {
  const shownNaming = expanded ? naming : undefined;
  const lastClosed = editJustClosed ? 'edit' : closed;

  return (
    <div className="folder-actions">
      <CreateItemButton
        quiet
        label={`New move tree in ${folderName}`}
        expanded={shownNaming === 'moveTree'}
        focus={lastClosed === 'moveTree'}
        onClick={() => onToggle('moveTree')}
      >
        <PlusIcon />
      </CreateItemButton>
      <CreateItemButton
        quiet
        label={`New folder in ${folderName}`}
        expanded={shownNaming === 'folder'}
        focus={lastClosed === 'folder'}
        onClick={() => onToggle('folder')}
      >
        <NewSubfolderIcon />
      </CreateItemButton>
      <FolderMenu
        folderName={folderName}
        lastClosed={lastClosed}
        onCreate={onOpenNaming}
        onRename={() => onEdit('rename')}
        onDelete={() => onEdit('delete')}
      />
    </div>
  );
}
