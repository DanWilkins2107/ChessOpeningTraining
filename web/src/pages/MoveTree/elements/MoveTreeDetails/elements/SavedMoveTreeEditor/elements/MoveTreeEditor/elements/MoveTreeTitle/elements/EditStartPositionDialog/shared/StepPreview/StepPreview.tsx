import type { Side } from '../../../../../../../../../../../../../../shared/Side/Side';
import { StartPositionPreview } from '../../../../../../../../../../../../../../shared/StartPositionPreview/StartPositionPreview';
import './StepPreview.css';

export function StepPreview({ fen, side }: { fen: string; side: Side }) {
  return (
    <div className="step-preview">
      <StartPositionPreview fen={fen} side={side} />
    </div>
  );
}
