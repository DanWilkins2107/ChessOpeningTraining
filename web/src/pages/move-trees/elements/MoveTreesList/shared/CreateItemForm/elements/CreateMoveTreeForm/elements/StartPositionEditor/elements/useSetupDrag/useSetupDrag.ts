import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';

const DRAG_THRESHOLD_PX = 4;

// A piece by its FEN letter, and its square if it's already on the board.
type Held = { symbol: string; from?: string };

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
  const board = useRef<HTMLDivElement>(null);
  const grip = useRef<(Held & { x: number; y: number }) | null>(null);
  // Only lifting and landing re-render. The pointer's position goes straight
  // to --drag-x and --drag-y, which place the dragged piece.
  const [dragged, setDragged] = useState<Held>();

  const squareAt = ({ clientX, clientY }: PointerEvent) => {
    const { left, top, width, height } = board.current!.getBoundingClientRect();
    const file = files[Math.floor(((clientX - left) / width) * 8)];
    const rank = ranks[Math.floor(((clientY - top) / height) * 8)];
    return file && rank ? `${file}${rank}` : undefined;
  };

  const grab = (event: PointerEvent, held: Held) => {
    if (event.button !== 0 || !event.isPrimary) return;
    grip.current = { ...held, x: event.clientX, y: event.clientY };
  };

  const letGo = () => {
    grip.current = null;
    setDragged(undefined);
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const held = grip.current;
    if (!held || !event.isPrimary) return;
    const { clientX, clientY, currentTarget } = event;
    if (!dragged) {
      // Released elsewhere before it became a drag.
      if (event.buttons === 0) {
        letGo();
        return;
      }
      const moved = Math.hypot(clientX - held.x, clientY - held.y);
      if (moved < DRAG_THRESHOLD_PX) return;
      // The release now lands here wherever it happens, and no click follows
      // on whatever is underneath.
      currentTarget.setPointerCapture(event.pointerId);
      setDragged(held);
      onLift();
    }
    currentTarget.style.setProperty('--drag-x', `${clientX}px`);
    currentTarget.style.setProperty('--drag-y', `${clientY}px`);
  };

  const onPointerUp = (event: PointerEvent) => {
    if (!event.isPrimary) return;
    letGo();
    if (dragged) onDrop(dragged, squareAt(event));
  };

  return {
    board,
    dragged,
    squareAt,
    grab,
    pointerProps: { onPointerMove, onPointerUp, onPointerCancel: letGo },
  };
}
