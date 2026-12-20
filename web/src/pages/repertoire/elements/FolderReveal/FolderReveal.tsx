import type { ReactNode } from 'react';
import './FolderReveal.css';

export function FolderReveal({
  open,
  children,
}: {
  open: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={open ? 'folder-reveal folder-reveal-open' : 'folder-reveal'}
      inert={!open}
      aria-hidden={!open}
    >
      {children}
    </div>
  );
}
