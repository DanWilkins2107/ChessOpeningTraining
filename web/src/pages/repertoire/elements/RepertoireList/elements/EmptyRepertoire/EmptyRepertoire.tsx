import { Button } from '../../../../../../shared/Button/Button';
import { FolderTile } from '../../shared/FolderTile/FolderTile';
import { PawnTile } from '../../../../shared/PawnTile/PawnTile';
import './EmptyRepertoire.css';

export function EmptyRepertoire({
  onCreateFolder,
  focusCreate = false,
}: {
  onCreateFolder: () => void;
  focusCreate?: boolean;
}) {
  return (
    <div className="empty-repertoire">
      <div className="empty-repertoire-tiles" aria-hidden="true">
        <FolderTile large />
        <PawnTile side="white" large />
      </div>
      <h2 className="empty-repertoire-title">Nothing here yet</h2>
      <Button disabled={false} onClick={onCreateFolder} autoFocus={focusCreate}>
        Create folder
      </Button>
    </div>
  );
}
