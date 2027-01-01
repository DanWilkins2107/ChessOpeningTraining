import { useId, useState } from 'react';
import type { CSSProperties } from 'react';
import { menuPosition } from './elements/menuPosition/menuPosition';
import { MoreIcon } from './elements/MoreIcon/MoreIcon';
import { RowMenuItem } from './elements/RowMenuItem/RowMenuItem';
import type { RowMenuAction } from './shared/RowMenuAction/RowMenuAction';
import { useRefocus } from '../useRefocus/useRefocus';
import './RowMenu.css';

type RowMenuProps = {
  name: string;
  lastClosed?: string;
  actions: RowMenuAction[];
};

export function RowMenu({ name, lastClosed, actions }: RowMenuProps) {
  const button = useRefocus(lastClosed);
  const menuId = useId();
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
