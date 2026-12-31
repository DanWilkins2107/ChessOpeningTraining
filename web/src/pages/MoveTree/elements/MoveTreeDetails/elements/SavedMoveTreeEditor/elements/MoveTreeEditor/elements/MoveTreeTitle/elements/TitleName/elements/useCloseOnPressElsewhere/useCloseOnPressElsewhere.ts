import { useEffect, useEffectEvent } from 'react';
import type { RefObject } from 'react';

// Escape closes it too.
export function useCloseOnPressElsewhere(
  isOpen: boolean,
  button: RefObject<HTMLButtonElement | null>,
  onClose: () => void,
) {
  const close = useEffectEvent(onClose);

  useEffect(() => {
    if (!isOpen) return;
    // On the document because Safari doesn't focus a clicked button, so the
    // button itself may get neither a blur nor an Escape.
    const onPointerDown = (event: PointerEvent) => {
      // The button's own click closes it.
      if (event.target !== button.current) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, button]);
}
