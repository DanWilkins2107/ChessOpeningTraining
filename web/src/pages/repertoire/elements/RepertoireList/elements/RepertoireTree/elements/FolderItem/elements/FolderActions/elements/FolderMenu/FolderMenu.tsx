import { useId, useState } from 'react';
import type { CSSProperties } from 'react';
import { BinIcon } from './elements/BinIcon/BinIcon';
import { FolderMenuItem } from './elements/FolderMenuItem/FolderMenuItem';
import { menuPosition } from './elements/menuPosition/menuPosition';
import { MoreIcon } from './elements/MoreIcon/MoreIcon';
import type { NamedItem } from '../../../../../../../../shared/NamedItem/NamedItem';
import { NewSubfolderIcon } from '../../shared/NewSubfolderIcon/NewSubfolderIcon';
import { PencilIcon } from '../../../../../../../../../../../../shared/PencilIcon/PencilIcon';
import { PlusIcon } from '../../../../../../../../shared/PlusIcon/PlusIcon';
import { useRefocus } from '../../../../../../../../../../../../shared/useRefocus/useRefocus';
import './FolderMenu.css';

type FolderMenuProps = {
  folderName: string;
  // Takes the focus each time this changes to something else that closed.
  lastClosed?: NamedItem | 'edit';
  onCreate: (item: NamedItem) => void;
  onRename: () => void;
  onDelete: () => void;
};

export function FolderMenu({
  folderName,
  lastClosed,
  onCreate,
  onRename,
  onDelete,
}: FolderMenuProps) {
  const button = useRefocus(lastClosed);
  const menuId = useId();
  // Undefined while closed, when the items aren't rendered.
  const [position, setPosition] = useState<CSSProperties>();

  return (
    <>
      <button
        type="button"
        ref={button}
        className="icon-button"
        aria-label={`More actions for ${folderName}`}
        title="More"
        popoverTarget={menuId}
        onClick={(event) => setPosition(menuPosition(event.currentTarget))}
      >
        <MoreIcon />
      </button>
      <div
        id={menuId}
        popover="auto"
        className="folder-menu"
        style={position}
        onToggle={(event) => {
          if (event.newState === 'closed') setPosition(undefined);
        }}
      >
        {position && (
          <>
            <FolderMenuItem
              variant="touch"
              menuId={menuId}
              label="New move tree"
              icon={<PlusIcon />}
              onClick={() => onCreate('moveTree')}
            />
            <FolderMenuItem
              variant="touch"
              menuId={menuId}
              label="New folder"
              icon={<NewSubfolderIcon />}
              onClick={() => onCreate('folder')}
            />
            <FolderMenuItem
              menuId={menuId}
              label="Rename"
              icon={<PencilIcon />}
              onClick={onRename}
            />
            <FolderMenuItem
              variant="danger"
              menuId={menuId}
              label="Delete"
              icon={<BinIcon />}
              onClick={onDelete}
            />
          </>
        )}
      </div>
    </>
  );
}
