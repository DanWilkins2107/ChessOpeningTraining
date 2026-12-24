import { FolderIcon } from './elements/FolderIcon/FolderIcon';
import './FolderTile.css';

export function FolderTile({ large = false }: { large?: boolean }) {
  return (
    <span className={large ? 'folder-tile folder-tile-large' : 'folder-tile'}>
      <FolderIcon />
    </span>
  );
}
