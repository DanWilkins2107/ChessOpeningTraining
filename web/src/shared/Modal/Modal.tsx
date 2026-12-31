import { useRef } from 'react';
import type { ReactNode, RefObject } from 'react';
import { useOpenDialogOnMount } from '../useOpenDialogOnMount/useOpenDialogOnMount';
import './Modal.css';

type ModalProps = {
  ref: RefObject<HTMLDialogElement | null>;
  titleId: string;
  detailId?: string;
  // Keeps it open, whichever way the user tries to close it.
  locked: boolean;
  // As wide as its contents, where the screen has room.
  wide?: boolean;
  onClose: () => void;
  children: ReactNode;
};

export function Modal({
  ref,
  titleId,
  detailId,
  locked,
  wide = false,
  onClose,
  children,
}: ModalProps) {
  const pressedBackdrop = useRef(false);

  useOpenDialogOnMount(ref);

  return (
    <dialog
      ref={ref}
      className={wide ? 'modal modal-wide' : 'modal'}
      aria-labelledby={titleId}
      aria-describedby={detailId}
      onClose={onClose}
      // Chrome lets repeated Escapes past onCancel, and closedby stops that.
      // Browsers without closedby still have onCancel.
      closedby={locked ? 'none' : 'closerequest'}
      onCancel={(event) => {
        if (locked) event.preventDefault();
      }}
      // Keeps the arrow keys from stepping through the moves behind.
      onKeyDown={(event) => event.stopPropagation()}
      // A press that starts inside, such as selecting the name, isn't a click
      // on the backdrop even if it ends there.
      onMouseDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={() => {
        if (pressedBackdrop.current && !locked) ref.current?.close();
      }}
    >
      <div className="modal-content">{children}</div>
    </dialog>
  );
}
