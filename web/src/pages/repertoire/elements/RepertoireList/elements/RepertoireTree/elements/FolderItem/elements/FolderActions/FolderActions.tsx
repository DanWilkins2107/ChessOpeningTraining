import type { NamedItem } from '../../../../../../shared/NamedItem/NamedItem';
import { NewSubfolderIcon } from './elements/NewSubfolderIcon/NewSubfolderIcon';
import { PlusIcon } from '../../../../../../shared/PlusIcon/PlusIcon';
import { RepertoireAction } from '../../../../../../shared/RepertoireAction/RepertoireAction';
import { RenameButton } from '../../../../../../../../../../shared/RenameButton/RenameButton';
import './FolderActions.css';

type FolderActionsProps = {
  folderName: string;
  naming?: NamedItem;
  closed?: NamedItem;
  onToggle: (item: NamedItem) => void;
  renamed: boolean;
  onRename: () => void;
};

export function FolderActions({
  folderName,
  naming,
  closed,
  onToggle,
  renamed,
  onRename,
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
      <RenameButton name={folderName} focus={renamed} onClick={onRename} />
    </div>
  );
}
