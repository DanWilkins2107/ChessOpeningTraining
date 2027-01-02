import { useEffect } from 'react';
import type { RefObject } from 'react';

export function useOpenDialogOnMount(
  dialog: RefObject<HTMLDialogElement | null>,
) {
  useEffect(() => dialog.current?.showModal(), [dialog]);
}
