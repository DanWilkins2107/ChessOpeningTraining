import type { ComponentProps } from 'react';
import { Board } from '../../../../../../../../../../elements/Board/Board';
import { useBoardSettings } from '../../../../../../../../../../shared/useBoardSettings/useBoardSettings';

type EditorBoardProps = Omit<
  ComponentProps<typeof Board>,
  'animatePieces' | 'showMoveHints'
>;

export function EditorBoard({
  position,
  orientation,
  onMove,
  children,
}: EditorBoardProps) {
  const { animatePieces, showMoveHints } = useBoardSettings();

  return (
    <Board
      position={position}
      orientation={orientation}
      animatePieces={animatePieces}
      showMoveHints={showMoveHints}
      onMove={onMove}
    >
      {children}
    </Board>
  );
}
