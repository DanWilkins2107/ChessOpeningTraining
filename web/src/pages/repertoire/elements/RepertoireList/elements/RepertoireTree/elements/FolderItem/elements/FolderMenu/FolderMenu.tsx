import { useId, useState } from 'react';
import { PencilIcon } from '../../../../../../../../../../shared/RenameButton/elements/PencilIcon/PencilIcon';
import { useRefocus } from '../../../../../../../../../../shared/useRefocus/useRefocus';
import './FolderMenu.css';

type FolderMenuProps = {
  folderName: string;
  focus: boolean;
  onDelete: () => void;
};

function BinIcon() {
  return (
    <svg className="folder-menu-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
    </svg>
  );
}

export function FolderMenu({ folderName, focus, onDelete }: FolderMenuProps) {
  const button = useRefocus(focus);
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, right: 0 });

  // PROTOTYPE ONLY: ?actions=bin shows a pencil and bin on the row
  // instead. The pencil does nothing.
  if (new URLSearchParams(window.location.search).get('actions') === 'bin')
    return (
      <>
        <button
          type="button"
          className="icon-button"
          aria-label={`Rename ${folderName}`}
          title="Rename"
        >
          <PencilIcon />
        </button>
        <button
          type="button"
          ref={button}
          className="icon-button"
          aria-label={`Delete ${folderName}`}
          title="Delete"
          onClick={onDelete}
        >
          <BinIcon />
        </button>
      </>
    );

  return (
    <>
      <button
        type="button"
        ref={button}
        className="icon-button"
        aria-label={`More actions for ${folderName}`}
        title="More"
        aria-expanded={open}
        popoverTarget={menuId}
      >
        <svg
          className="folder-menu-dots"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle cx="5" cy="12" r="1.8" />
          <circle cx="12" cy="12" r="1.8" />
          <circle cx="19" cy="12" r="1.8" />
        </svg>
      </button>
      {/* A popover sits above everything, so the card can't clip it. */}
      <div
        id={menuId}
        popover="auto"
        className="folder-menu"
        style={position}
        onBeforeToggle={() => {
          const box = button.current!.getBoundingClientRect();
          setPosition({
            top: box.bottom + 4,
            right: document.documentElement.clientWidth - box.right,
          });
        }}
        onToggle={(event) => setOpen(event.newState === 'open')}
      >
        {/* PROTOTYPE ONLY: does nothing yet. */}
        <button type="button" className="folder-menu-item">
          <PencilIcon />
          Rename
        </button>
        <button
          type="button"
          className="folder-menu-item folder-menu-item-danger"
          onClick={onDelete}
        >
          <BinIcon />
          Delete
        </button>
      </div>
    </>
  );
}
