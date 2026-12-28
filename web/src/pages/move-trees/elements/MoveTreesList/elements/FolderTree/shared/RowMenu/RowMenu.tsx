import { useId, useState } from 'react';
import type { CSSProperties } from 'react';
import { menuPosition } from './elements/menuPosition/menuPosition';
import { MoreIcon } from './elements/MoreIcon/MoreIcon';
import { RowMenuItem } from './elements/RowMenuItem/RowMenuItem';
import type { RowMenuAction } from './shared/RowMenuAction/RowMenuAction';
import { useRefocus } from '../../../../../../../../shared/useRefocus/useRefocus';
import './RowMenu.css';

type RowMenuProps = {
  // Of the row's folder or move tree.
  name: string;
  // Takes the focus each time this changes to something else that closed.
  lastClosed?: string;
  actions: RowMenuAction[];
};

export function RowMenu({ name, lastClosed, actions }: RowMenuProps) {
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
        aria-label={`More actions for ${name}`}
        title="More"
        popoverTarget={menuId}
        onClick={(event) => setPosition(menuPosition(event.currentTarget))}
      >
        <MoreIcon />
      </button>
      <div
        id={menuId}
        popover="auto"
        className="row-menu"
        style={position}
        onToggle={(event) => {
          if (event.newState === 'closed') setPosition(undefined);
        }}
      >
        {position &&
          actions.map((action) => (
            <RowMenuItem key={action.label} menuId={menuId} action={action} />
          ))}
      </div>
    </>
  );
}
