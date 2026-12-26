import type { ReactNode } from 'react';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import type { Engine } from '../../shared/Engine/Engine';
import { EvalBar } from './elements/EvalBar/EvalBar';
import './BoardWithEvalBar.css';

type BoardWithEvalBarProps = {
  engine: Engine;
  orientation: Side;
  children: ReactNode;
};

export function BoardWithEvalBar({
  engine,
  orientation,
  children,
}: BoardWithEvalBarProps) {
  return (
    <div className="board-with-eval-bar">
      {engine.settings.on && (
        <EvalBar score={engine.lines[0]?.score} orientation={orientation} />
      )}
      <div className="board-with-eval-bar-squares">{children}</div>
    </div>
  );
}
