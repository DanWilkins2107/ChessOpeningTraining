import { useEffect } from 'react';
import type { RefObject } from 'react';

export function useOpenDialog(dialog: RefObject<HTMLDialogElement | null>) {
  useEffect(() => dialog.current?.showModal(), [dialog]);
}
