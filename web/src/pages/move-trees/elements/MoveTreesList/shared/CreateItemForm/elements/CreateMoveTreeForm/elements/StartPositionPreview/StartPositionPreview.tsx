import { Board } from '../../../../../../../../../../elements/Board/Board';
import { settledPosition } from '../../../../../../../../../../shared/settledPosition/settledPosition';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import './StartPositionPreview.css';

type StartPositionPreviewProps = { fen: string; side: Side };

export function StartPositionPreview({ fen, side }: StartPositionPreviewProps) {
  return (
    <div className="start-position-preview">
      <Board
        position={settledPosition(fen)}
        orientation={side}
        animatePieces={false}
        showMoveHints={false}
      />
    </div>
  );
}
