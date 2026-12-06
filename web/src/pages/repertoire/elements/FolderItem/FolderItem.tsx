import { useId, useState } from 'react';
import { FolderTile } from '../FolderTile/FolderTile';
import { MoveTreeItem } from '../MoveTreeItem/MoveTreeItem';
import type { RepertoireFolder } from '../RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import './FolderItem.css';

export function FolderItem({
  folder: { name },
  moveTrees,
}: {
  folder: RepertoireFolder;
  moveTrees: RepertoireMoveTree[];
}) {
  const [expanded, setExpanded] = useState(false);
  const childrenId = useId();
  return (
    <li>
      <button
        type="button"
        className="folder-item"
        aria-expanded={expanded}
        aria-controls={childrenId}
        onClick={() => setExpanded(!expanded)}
      >
        <svg
          className="folder-item-chevron"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M9 6l6 6-6 6" />
        </svg>
        <FolderTile />
        <span className="folder-item-name">{name}</span>
      </button>
      <div
        className="folder-item-reveal"
        inert={!expanded}
        aria-hidden={!expanded}
      >
        <ul id={childrenId} className="folder-item-children">
          {moveTrees.length === 0 ? (
            <li className="folder-item-empty">No move trees yet</li>
          ) : (
            moveTrees.map((moveTree) => (
              <MoveTreeItem key={moveTree.id} moveTree={moveTree} />
            ))
          )}
        </ul>
      </div>
    </li>
  );
}
