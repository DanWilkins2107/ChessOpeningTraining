import type { ReactNode } from 'react';
import './PlayLayout.css';

type PlayLayoutProps = {
  progress?: ReactNode;
  board: ReactNode;
  prompt: ReactNode;
};

export function PlayLayout({ progress, board, prompt }: PlayLayoutProps) {
  return (
    <div className="play-layout">
      {progress && <div className="play-layout-progress">{progress}</div>}
      <div className="play-layout-board">{board}</div>
      <section className="play-layout-prompt">{prompt}</section>
    </div>
  );
}
