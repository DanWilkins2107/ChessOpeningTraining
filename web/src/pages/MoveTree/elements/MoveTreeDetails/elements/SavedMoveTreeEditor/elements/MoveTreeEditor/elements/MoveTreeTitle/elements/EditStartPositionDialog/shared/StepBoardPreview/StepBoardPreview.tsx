import type { Side } from '../../../../../../../../../../../../../../shared/Side/Side';
import { StartPositionPreview } from '../../../../../../../../../../../../../../shared/StartPositionPreview/StartPositionPreview';
import './StepBoardPreview.css';

export function StepBoardPreview({ fen, side }: { fen: string; side: Side }) {
  return (
    <div className="step-board-preview">
      <StartPositionPreview fen={fen} side={side} />
    </div>
  );
}
