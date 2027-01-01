import type { ReactNode } from 'react';
import './StepLayout.css';

type StepLayoutProps = {
  treeName: string;
  titleId: string;
  title: string;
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
          <h2 id={titleId} className="step-layout-title">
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
