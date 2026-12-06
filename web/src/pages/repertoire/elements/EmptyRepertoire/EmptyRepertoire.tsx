import { Button } from '../../../../shared/Button/Button';
import { FolderTile } from '../FolderTile/FolderTile';
import { PawnTile } from '../PawnTile/PawnTile';
import './EmptyRepertoire.css';

export function EmptyRepertoire({
  onCreateFolder,
  onCreateMoveTree,
  focusCreate = false,
}: {
  onCreateFolder: () => void;
  onCreateMoveTree: () => void;
  focusCreate?: boolean;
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
          autoFocus={focusCreate}
        >
          Create move tree
        </Button>
        <button
          type="button"
          className="empty-repertoire-secondary"
          onClick={onCreateFolder}
        >
          Create folder
        </button>
      </div>
    </div>
  );
}
