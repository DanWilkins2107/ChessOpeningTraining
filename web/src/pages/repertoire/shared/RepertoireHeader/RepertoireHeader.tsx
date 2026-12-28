import type { ReactNode, Ref } from 'react';
import './RepertoireHeader.css';

type RepertoireHeaderProps = {
  headingRef?: Ref<HTMLHeadingElement>;
  children?: ReactNode;
};

export function RepertoireHeader({
  headingRef,
  children,
}: RepertoireHeaderProps) {
  return (
    <header className="repertoire-header">
      <h2 ref={headingRef} className="repertoire-header-title" tabIndex={-1}>
        Move trees
      </h2>
      <div className="repertoire-header-actions">{children}</div>
    </header>
  );
}
