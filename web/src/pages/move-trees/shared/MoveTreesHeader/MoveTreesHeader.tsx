import type { ReactNode, Ref } from 'react';
import './MoveTreesHeader.css';

type MoveTreesHeaderProps = {
  headingRef?: Ref<HTMLHeadingElement>;
  children?: ReactNode;
};

export function MoveTreesHeader({
  headingRef,
  children,
}: MoveTreesHeaderProps) {
  return (
    <header className="move-trees-header">
      <h2 ref={headingRef} className="move-trees-header-title" tabIndex={-1}>
        Move trees
      </h2>
      <div className="move-trees-header-actions">{children}</div>
    </header>
  );
}
