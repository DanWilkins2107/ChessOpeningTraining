import type { ReactNode } from 'react';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import type { Engine } from '../../shared/Engine/Engine';
import { EvalBar } from './elements/EvalBar/EvalBar';
import './EditorBoardRow.css';

type EditorBoardRowProps = {
  engine: Engine;
  orientation: Side;
  children: ReactNode;
};

export function EditorBoardRow({
  engine,
  orientation,
  children,
}: EditorBoardRowProps) {
  return (
    <div className="editor-board-row">
      {engine.settings.on && (
        <EvalBar score={engine.lines[0]?.score} orientation={orientation} />
      )}
      <div className="editor-board-row-squares">{children}</div>
    </div>
  );
}
