import { Button } from '../../../../../../shared/Button/Button';
import { FolderTile } from '../../../../../../shared/FolderTile/FolderTile';
import { PawnTile } from '../../../../../../shared/PawnTile/PawnTile';
import './EmptyRepertoire.css';

export function EmptyRepertoire({
  onCreateMoveTree,
  onCreateFolder,
  focusCreateMoveTree = false,
  focusCreateFolder = false,
}: {
  onCreateMoveTree: () => void;
  onCreateFolder: () => void;
  focusCreateMoveTree?: boolean;
  focusCreateFolder?: boolean;
}) {
  return (
    <div className="empty-repertoire">
      <div className="empty-repertoire-tiles" aria-hidden="true">
        <FolderTile large />
        <PawnTile side="white" large />
      </div>
      <h2 className="empty-repertoire-title">Nothing here yet</h2>
      <div className="empty-repertoire-actions">
        <Button
          disabled={false}
          onClick={onCreateMoveTree}
          autoFocus={focusCreateMoveTree}
        >
          Create move tree
        </Button>
        <Button
          disabled={false}
          variant="secondary"
          onClick={onCreateFolder}
          autoFocus={focusCreateFolder}
        >
          Create folder
        </Button>
      </div>
    </div>
  );
}
