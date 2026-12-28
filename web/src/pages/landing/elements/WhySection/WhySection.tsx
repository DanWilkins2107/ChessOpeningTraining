import type { ReactNode } from 'react';
import { PatternsDemo } from './elements/PatternsDemo/PatternsDemo';
import type { Pattern } from './elements/PatternsDemo/elements/patterns/patterns.constants';
import './WhySection.css';

type WhySectionProps = {
  patterns: Pattern[];
  children: ReactNode;
};

export function WhySection({ patterns, children }: WhySectionProps) {
  return (
    <div className="why-section">
      <div className="why-section-text">
        <h2>Why use ChessTrees?</h2>
        {children}
      </div>
      <PatternsDemo patterns={patterns} />
    </div>
  );
}
