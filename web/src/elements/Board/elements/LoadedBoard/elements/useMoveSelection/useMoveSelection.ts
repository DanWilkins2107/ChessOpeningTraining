import { useState } from 'react';
import type { Color, Move, PartialMove, PieceSymbol } from 'chess.ts';
import { fenWithPawnMoved } from './elements/fenWithPawnMoved/fenWithPawnMoved';
import { selectionAt } from './elements/selectionAt/selectionAt';

type Selection = { position: string; square: string; moves: Move[] };

type Promotion = {
  position: string;
  from: string;
  to: string;
  color: Color;
  shown: string;
};

export function useMoveSelection(
  position: string,
  onMove?: (move: PartialMove) => void,
) {
  const [selection, setSelection] = useState<Selection | null>(null);
  const [promotion, setPromotion] = useState<Promotion | null>(null);
  const selected = selection?.position === position ? selection : undefined;
  const promoting = promotion?.position === position ? promotion : undefined;

  const choose = (square: string) => {
    const move = selected?.moves.find((legal) => legal.to === square);
    if (move === undefined) {
      setSelection(selectionAt(position, square));
      return;
    }
    setSelection(null);
    const { from, to, color } = move;
    if (move.promotion !== undefined) {
      setPromotion({
        position,
        from,
        to,
        color,
        shown: fenWithPawnMoved(position, from, to, color),
      });
      return;
    }
    // The board only hands out choose alongside onMove.
    onMove!({ from, to });
  };

  const pickUp = (square: string) => {
    const picked = selectionAt(position, square);
    if (picked !== null) setSelection(picked);
    return picked !== null;
  };

  const promote = (piece: PieceSymbol) => {
    setPromotion(null);
    onMove!({ from: promoting!.from, to: promoting!.to, promotion: piece });
  };

  const cancelPromotion = () => setPromotion(null);

  return { selected, choose, pickUp, promoting, promote, cancelPromotion };
}
