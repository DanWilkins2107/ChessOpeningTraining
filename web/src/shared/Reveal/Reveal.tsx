import type { ReactNode, Ref } from 'react';
import './Reveal.css';

export function Reveal({
  open,
  ref,
  children,
}: {
  open: boolean;
  ref?: Ref<HTMLDivElement>;
  children: ReactNode;
}) {
  return (
    <div
      ref={ref}
      className={open ? 'reveal reveal-open' : 'reveal'}
      inert={!open}
      aria-hidden={!open}
    >
      {children}
    </div>
  );
}
