import type { FolderEdit } from '../../shared/FolderEdit/FolderEdit';
import type { NamedItem } from '../../../../../../shared/NamedItem/NamedItem';
import { FolderMenu } from './elements/FolderMenu/FolderMenu';
import { NewSubfolderIcon } from './shared/NewSubfolderIcon/NewSubfolderIcon';
import { PlusIcon } from '../../../../../../shared/PlusIcon/PlusIcon';
import { RepertoireAction } from '../../../../../../shared/RepertoireAction/RepertoireAction';
import './FolderActions.css';

type FolderActionsProps = {
  folderName: string;
  expanded: boolean;
  naming?: NamedItem;
  closed?: NamedItem;
  editJustClosed: boolean;
  onToggle: (item: NamedItem) => void;
  // Never closes a row, unlike onToggle.
  onOpenNaming: (item: NamedItem) => void;
  onEdit: (edit: FolderEdit) => void;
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
  // A closed folder hides its naming row.
  const shownNaming = expanded ? naming : undefined;
  // What last closed, so the focus can go back to its button.
  const lastClosed = editJustClosed ? 'edit' : closed;

  return (
    <div className="folder-actions">
      <RepertoireAction
        quiet
        label={`New move tree in ${folderName}`}
        expanded={shownNaming === 'moveTree'}
        focus={lastClosed === 'moveTree'}
        onClick={() => onToggle('moveTree')}
      >
        <PlusIcon />
      </RepertoireAction>
      <RepertoireAction
        quiet
        label={`New folder in ${folderName}`}
        expanded={shownNaming === 'folder'}
        focus={lastClosed === 'folder'}
        onClick={() => onToggle('folder')}
      >
        <NewSubfolderIcon />
      </RepertoireAction>
      <FolderMenu
        folderName={folderName}
        // On touch the create buttons are hidden, so the menu takes their focus.
        lastClosed={lastClosed}
        onCreate={onOpenNaming}
        onRename={() => onEdit('rename')}
        onDelete={() => onEdit('delete')}
      />
    </div>
  );
}
