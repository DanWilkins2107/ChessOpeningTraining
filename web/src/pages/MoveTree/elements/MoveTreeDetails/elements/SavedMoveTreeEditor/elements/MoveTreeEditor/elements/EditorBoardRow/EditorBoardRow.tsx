import type { ReactNode } from 'react';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import type { Engine } from '../../shared/Engine/Engine';
import { EvalBar } from './elements/EvalBar/EvalBar';
import { useFocusOnUnlock } from './elements/useFocusOnUnlock/useFocusOnUnlock';
import './EditorBoardRow.css';

type EditorBoardRowProps = {
  engine: Engine;
  orientation: Side;
  locked: boolean;
  children: ReactNode;
};

export function EditorBoardRow({
  engine,
  orientation,
  locked,
  children,
}: EditorBoardRowProps) {
  const board = useFocusOnUnlock(locked);

  return (
    <div className="editor-board-row">
      {engine.settings.on && (
        <EvalBar score={engine.lines[0]?.score} orientation={orientation} />
      )}
      <div
        ref={board}
        role="group"
        aria-label="Board"
        tabIndex={-1}
        className="editor-board-row-squares"
      >
        {children}
      </div>
    </div>
  );
}
