import type { ReactNode, RefObject } from 'react';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import type { Engine } from '../../shared/Engine/Engine';
import { EvalBar } from './elements/EvalBar/EvalBar';
import './EditorBoardRow.css';

type EditorBoardRowProps = {
  engine: Engine;
  orientation: Side;
  focusRef?: RefObject<HTMLDivElement | null>;
  children: ReactNode;
};

export function EditorBoardRow({
  engine,
  orientation,
  focusRef,
  children,
}: EditorBoardRowProps) {
  return (
    <div className="editor-board-row">
      {engine.settings.on && (
        <EvalBar score={engine.lines[0]?.score} orientation={orientation} />
      )}
      <div
        ref={focusRef}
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
