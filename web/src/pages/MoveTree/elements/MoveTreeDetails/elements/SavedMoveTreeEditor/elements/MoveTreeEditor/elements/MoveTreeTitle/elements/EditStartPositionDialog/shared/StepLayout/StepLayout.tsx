import type { ReactNode, RefObject } from 'react';
import './StepLayout.css';

type StepLayoutProps = {
  treeName: string;
  titleId: string;
  title: string;
  // Makes the title focusable, for a step that moves focus to it.
  titleRef?: RefObject<HTMLHeadingElement | null>;
  // Beside the rest where there's room, and above the buttons where there isn't.
  board: ReactNode;
  error?: ReactNode;
  actions: ReactNode;
  children: ReactNode;
};

export function StepLayout({
  treeName,
  titleId,
  title,
  titleRef,
  board,
  error,
  actions,
  children,
}: StepLayoutProps) {
  return (
    <div className="step-layout">
      <div className="step-layout-main">
        <div>
          <p className="step-layout-tree">{treeName}</p>
          <h2
            ref={titleRef}
            id={titleId}
            tabIndex={titleRef && -1}
            className="step-layout-title"
          >
            {title}
          </h2>
        </div>
        {children}
      </div>
      <div className="step-layout-board">{board}</div>
      <div className="step-layout-footer">
        {error}
        <div className="step-layout-actions">{actions}</div>
      </div>
    </div>
  );
}
