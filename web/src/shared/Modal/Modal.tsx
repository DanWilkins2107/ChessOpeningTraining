import { useEffect, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';
import './Modal.css';

type ModalProps = {
  ref: RefObject<HTMLDialogElement | null>;
  titleId: string;
  detailId?: string;
  locked: boolean;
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

  useEffect(() => ref.current?.showModal(), [ref]);

  return (
    <dialog
      ref={ref}
      className={wide ? 'modal modal-wide' : 'modal'}
      aria-labelledby={titleId}
      aria-describedby={detailId}
      onClose={onClose}
      closedby={locked ? 'none' : 'closerequest'}
      onCancel={(event) => {
        if (locked) event.preventDefault();
      }}
      onKeyDown={(event) => event.stopPropagation()}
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
