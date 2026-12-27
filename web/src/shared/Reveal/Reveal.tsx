import type { ReactNode } from 'react';
import './Reveal.css';

export function Reveal({
  open,
  children,
}: {
  open: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={open ? 'reveal reveal-open' : 'reveal'}
      inert={!open}
      aria-hidden={!open}
    >
      {children}
    </div>
  );
}
