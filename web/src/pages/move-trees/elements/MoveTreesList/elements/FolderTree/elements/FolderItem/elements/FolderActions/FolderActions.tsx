import type { NamedItem } from '../../../../../../shared/NamedItem/NamedItem';
import { NewSubfolderIcon } from './elements/NewSubfolderIcon/NewSubfolderIcon';
import { PlusIcon } from '../../../../../../shared/PlusIcon/PlusIcon';
import { MoveTreesAction } from '../../../../../../shared/MoveTreesAction/MoveTreesAction';
import './FolderActions.css';

type FolderActionsProps = {
  folderName: string;
  naming?: NamedItem;
  closed?: NamedItem;
  onToggle: (item: NamedItem) => void;
};

export function FolderActions({
  folderName,
  naming,
  closed,
  onToggle,
}: FolderActionsProps) {
  return (
    <div className="folder-actions">
      <MoveTreesAction
        quiet
        label={`New move tree in ${folderName}`}
        expanded={naming === 'moveTree'}
        focus={closed === 'moveTree'}
        onClick={() => onToggle('moveTree')}
      >
        <PlusIcon />
      </MoveTreesAction>
      <MoveTreesAction
        quiet
        label={`New folder in ${folderName}`}
        expanded={naming === 'folder'}
        focus={closed === 'folder'}
        onClick={() => onToggle('folder')}
      >
        <NewSubfolderIcon />
      </MoveTreesAction>
    </div>
  );
}
