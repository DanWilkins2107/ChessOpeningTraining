import { useState } from 'react';
import { pieceOn } from '../../shared/pieceOn/pieceOn';
import { putPiece } from './elements/putPiece/putPiece';

export function usePieceSetup(fen: string, onChange: (fen: string) => void) {
  // What a tap on the board does: place this piece, by its FEN letter, or
  // remove one ('bin'). Without a tool, taps move the pieces already there.
  const [tool, setTool] = useState<string>();
  const [selection, setSelection] = useState<{ fen: string; square: string }>();
  // Any change to the position deselects.
  const selected = selection?.fen === fen ? selection.square : undefined;

  const letGo = () => {
    setTool(undefined);
    setSelection(undefined);
  };

  const put = (symbol: string, squares: { from?: string; to?: string }) =>
    onChange(putPiece(fen, symbol, squares));

  const applyTool = (held: string, square: string) => {
    const piece = pieceOn(fen, square);
    if (held !== 'bin' && held !== piece) put(held, { to: square });
    else if (piece) put(piece, { from: square });
  };

  const tapPiece = (square: string) => {
    if (selected === square) setSelection(undefined);
    else if (selected) {
      // Only a square with a piece on it is ever selected.
      put(pieceOn(fen, selected)!, { from: selected, to: square });
    } else if (pieceOn(fen, square)) setSelection({ fen, square });
  };

  const tapSquare = (square: string) =>
    tool ? applyTool(tool, square) : tapPiece(square);

  const tapTool = (next: string) => {
    if (next === 'bin' && selected) {
      applyTool('bin', selected);
      return;
    }
    setSelection(undefined);
    setTool(tool === next ? undefined : next);
  };

  return { tool, selected, put, letGo, tapSquare, tapTool };
}
