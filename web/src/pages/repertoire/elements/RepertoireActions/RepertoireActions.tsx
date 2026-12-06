import type { RefObject } from 'react';
import './RepertoireActions.css';

type RepertoireActionsProps = {
  namingMoveTree: boolean;
  namingFolder: boolean;
  moveTreeOpener: RefObject<HTMLButtonElement | null>;
  folderOpener: RefObject<HTMLButtonElement | null>;
  onMoveTree: () => void;
  onFolder: () => void;
};

// Sits beside the page's heading: page.css lays the heading out in row 1.
export function RepertoireActions({
  namingMoveTree,
  namingFolder,
  moveTreeOpener,
  folderOpener,
  onMoveTree,
  onFolder,
}: RepertoireActionsProps) {
  return (
    <div className="repertoire-actions">
      <button
        type="button"
        ref={moveTreeOpener}
        className="repertoire-action"
        aria-label="New move tree"
        title="New move tree"
        aria-expanded={namingMoveTree}
        onClick={onMoveTree}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="repertoire-action-plus" d="M12 5v14M5 12h14" />
        </svg>
      </button>
      <button
        type="button"
        ref={folderOpener}
        className="repertoire-action"
        aria-label="New folder"
        title="New folder"
        aria-expanded={namingFolder}
        onClick={onFolder}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h4l2 2.2h7A2.5 2.5 0 0 1 21 8.7v8.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z" />
          <path
            className="repertoire-action-plus repertoire-action-folder-plus"
            d="M12 10v6M9 13h6"
          />
        </svg>
      </button>
    </div>
  );
}
