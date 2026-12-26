import { FolderChevron } from './elements/FolderChevron/FolderChevron';
import { FolderTile } from '../FolderTile/FolderTile';
import './FolderToggle.css';

export function FolderToggle({
  name,
  expanded,
  controls,
  onToggle,
}: {
  name: string;
  expanded: boolean;
  controls: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className="folder-toggle"
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={onToggle}
    >
      <FolderChevron open={expanded} />
      <FolderTile />
      <span className="folder-toggle-name" title={name}>
        {name}
      </span>
    </button>
  );
}
