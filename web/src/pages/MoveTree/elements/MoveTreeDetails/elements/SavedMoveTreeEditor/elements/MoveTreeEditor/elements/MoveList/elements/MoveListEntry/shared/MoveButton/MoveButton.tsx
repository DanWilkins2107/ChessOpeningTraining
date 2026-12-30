import { useContext } from 'react';
import type { ListedMove } from '../../../../shared/ListedMove/ListedMove';
import { MoveListContext } from '../../../../shared/MoveListContext/MoveListContext';
import './MoveButton.css';

type MoveButtonProps = { move: ListedMove };

// MoveList sets aria-current, so stepping doesn't redraw any buttons.
export function MoveButton({ move: { san, line, label } }: MoveButtonProps) {
  const { goTo, registerMoveButton } = useContext(MoveListContext);
  return (
    <button
      type="button"
      ref={(button: HTMLButtonElement) => registerMoveButton(line, button)}
      className="move-list-move"
      aria-label={label}
      onClick={() => goTo(line)}
    >
      {san}
    </button>
  );
}
