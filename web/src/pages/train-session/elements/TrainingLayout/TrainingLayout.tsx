import type { ReactNode } from 'react';
import './TrainingLayout.css';

type TrainingLayoutProps = {
  board: ReactNode;
  prompt: ReactNode;
  feedback: ReactNode;
  progress: ReactNode;
  moves: ReactNode;
  actions: ReactNode;
};

// Only places the sections, so each exercise type can fill them its own way.
export function TrainingLayout({
  board,
  prompt,
  feedback,
  progress,
  moves,
  actions,
}: TrainingLayoutProps) {
  return (
    <section aria-label="Training" className="training-layout">
      <div className="training-layout-board">{board}</div>
      <div className="training-layout-panel">
        <div className="training-layout-summary">
          <div className="training-layout-prompt">{prompt}</div>
          <div role="status" className="training-layout-feedback">
            {feedback}
          </div>
          <div>{progress}</div>
        </div>
        <div
          role="region"
          aria-label="Moves"
          tabIndex={0}
          className="training-layout-moves"
        >
          {moves}
        </div>
        <div className="training-layout-actions">{actions}</div>
      </div>
    </section>
  );
}
