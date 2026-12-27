import { useMemo } from 'react';
import { Board } from '../../../../../elements/Board/Board';
import { linePosition } from '../../../../../shared/linePosition/linePosition';
import type { Side } from '../../../../../shared/Side/Side';

export function LineBoard({ line, side }: { line: string; side: Side }) {
  const position = useMemo(
    () => linePosition(line.split(' ').filter(Boolean)),
    [line],
  );
  return (
    <Board
      position={position}
      orientation={side}
      animatePieces
      showMoveHints={false}
    />
  );
}
