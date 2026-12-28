import type { ComponentProps } from 'react';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { BoardLoading } from '../../shared/BoardLoading/BoardLoading';
import { LoadedBoard } from './elements/LoadedBoard/LoadedBoard';

export function Board({
  position,
  orientation,
  animatePieces,
  showMoveHints,
  onMove,
  children,
}: ComponentProps<typeof LoadedBoard>) {
  return (
    <LoadBoundary Loading={BoardLoading} LoadError={BoardLoading}>
      <LoadedBoard
        position={position}
        orientation={orientation}
        animatePieces={animatePieces}
        showMoveHints={showMoveHints}
        onMove={onMove}
      >
        {children}
      </LoadedBoard>
    </LoadBoundary>
  );
}
