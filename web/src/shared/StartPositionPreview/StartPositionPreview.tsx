import { Board } from '../../elements/Board/Board';
import { settledPosition } from '../settledPosition/settledPosition';
import type { Side } from '../Side/Side';

type StartPositionPreviewProps = { fen: string; side: Side };

export function StartPositionPreview({ fen, side }: StartPositionPreviewProps) {
  return (
    <Board
      position={settledPosition(fen)}
      orientation={side}
      animatePieces={false}
      showMoveHints={false}
    />
  );
}
