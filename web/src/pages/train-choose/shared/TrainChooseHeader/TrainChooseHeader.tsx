import type { ReactNode } from 'react';
import './TrainChooseHeader.css';

export function TrainChooseHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="train-choose-header">
      <h1>Select training content</h1>
      {children}
    </header>
  );
}
