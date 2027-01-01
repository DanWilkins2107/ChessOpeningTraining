import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import type { Piece } from '../../../../../../../../../../../../shared/pieces/pieces.constants';
import { DRAG_THRESHOLD_PX } from './useSetupDrag.constants';

type Held = { piece: Piece; from?: string };

type SetupDragOptions = {
  files: string[];
  ranks: number[];
  onLift: () => void;
  // Without a square, the piece was dropped off the board.
  onDrop: (held: Held, square?: string) => void;
};

export function useSetupDrag({
  files,
  ranks,
  onLift,
  onDrop,
}: SetupDragOptions) {
  const boardRef = useRef<HTMLDivElement>(null);
  const grip = useRef<
    (Held & { x: number; y: number; pointerId: number; lifted: boolean }) | null
  >(null);
  // Only lifting and landing re-render. The pointer's position goes straight
  // to --drag-x and --drag-y, which place the dragged piece.
  const [dragged, setDragged] = useState<Held>();

  const squareAt = ({ clientX, clientY }: PointerEvent) => {
    const { left, top, width, height } =
      boardRef.current!.getBoundingClientRect();
    const file = files[Math.floor(((clientX - left) / width) * 8)];
    const rank = ranks[Math.floor(((clientY - top) / height) * 8)];
    return file && rank ? `${file}${rank}` : undefined;
  };

  const grab = (event: PointerEvent, held: Held) => {
    if (event.button !== 0 || !event.isPrimary) return;
    grip.current = {
      ...held,
      pointerId: event.pointerId,
      lifted: false,
      x: event.clientX,
      y: event.clientY,
    };
  };

  const letGo = (event: PointerEvent) => {
    if (event.pointerId !== grip.current?.pointerId) return;
    grip.current = null;
    setDragged(undefined);
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const held = grip.current;
    if (!held || held.pointerId !== event.pointerId) return;
    const { clientX, clientY, currentTarget } = event;
    if (!held.lifted) {
      // Released elsewhere before it became a drag.
      if (event.buttons === 0) {
        letGo(event);
        return;
      }
      const moved = Math.hypot(clientX - held.x, clientY - held.y);
      if (moved < DRAG_THRESHOLD_PX) return;
      // The release now lands here wherever it happens, and no click follows
      // on whatever is underneath.
      currentTarget.setPointerCapture(event.pointerId);
      held.lifted = true;
      setDragged(held);
      onLift();
    }
    currentTarget.style.setProperty('--drag-x', `${clientX}px`);
    currentTarget.style.setProperty('--drag-y', `${clientY}px`);
  };

  const onPointerUp = (event: PointerEvent) => {
    const held = grip.current;
    if (held?.pointerId !== event.pointerId) return;
    letGo(event);
    if (held.lifted) onDrop(held, squareAt(event));
  };

  return {
    boardRef,
    dragged,
    squareAt,
    grab,
    pointerProps: { onPointerMove, onPointerUp, onPointerCancel: letGo },
  };
}
