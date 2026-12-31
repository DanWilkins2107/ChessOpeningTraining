import { Fragment, useId, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { menuPosition } from './elements/menuPosition/menuPosition';
import { MoreIcon } from './elements/MoreIcon/MoreIcon';
import { RowMenuItem } from './elements/RowMenuItem/RowMenuItem';
import type { RowMenuAction } from './shared/RowMenuAction/RowMenuAction';
import { useRefocus } from '../useRefocus/useRefocus';
import './RowMenu.css';

type RowMenuProps = {
  // Of the row's folder or move tree.
  name: string;
  // Takes the focus each time this changes to something else that closed.
  lastClosed?: string;
  actions: RowMenuAction[];
  // Shown above the last action.
  settings?: ReactNode;
};

export function RowMenu({ name, lastClosed, actions, settings }: RowMenuProps) {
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
        onClick={(event) =>
          setPosition(menuPosition(event.currentTarget, !!settings))
        }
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
          actions.map((action, index) => (
            <Fragment key={action.label}>
              {index === actions.length - 1 && settings}
              <RowMenuItem menuId={menuId} action={action} />
            </Fragment>
          ))}
      </div>
    </>
  );
}
