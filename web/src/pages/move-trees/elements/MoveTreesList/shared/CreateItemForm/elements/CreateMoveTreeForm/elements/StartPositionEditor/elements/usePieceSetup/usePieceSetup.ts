import { useState } from 'react';
import { pieceLetterOn } from './elements/pieceLetterOn/pieceLetterOn';
import { placeMoveOrRemovePiece } from './elements/placeMoveOrRemovePiece/placeMoveOrRemovePiece';

export function usePieceSetup(fen: string, onChange: (fen: string) => void) {
  // What a tap on the board does: place this piece, by its FEN letter, or
  // remove one ('bin'). Without a tool, taps move the pieces already there.
  const [tool, setTool] = useState<string>();
  const [selection, setSelection] = useState<{ fen: string; square: string }>();
  // Any change to the position deselects.
  const selected = selection?.fen === fen ? selection.square : undefined;

  const placeMoveOrRemove = (
    symbol: string,
    squares: { from?: string; to?: string },
  ) => onChange(placeMoveOrRemovePiece(fen, symbol, squares));

  const applyTool = (held: string, square: string) => {
    const piece = pieceLetterOn(fen, square);
    if (held !== 'bin' && held !== piece)
      placeMoveOrRemove(held, { to: square });
    else if (piece) placeMoveOrRemove(piece, { from: square });
  };

  const selectOrMovePiece = (square: string) => {
    if (selected === square) setSelection(undefined);
    else if (selected) {
      // Only a square with a piece on it is ever selected.
      placeMoveOrRemove(pieceLetterOn(fen, selected)!, {
        from: selected,
        to: square,
      });
    } else if (pieceLetterOn(fen, square)) setSelection({ fen, square });
  };

  const tapSquare = (square: string) =>
    tool ? applyTool(tool, square) : selectOrMovePiece(square);

  const tapTool = (next: string) => {
    if (next === 'bin' && selected) {
      applyTool('bin', selected);
      return;
    }
    setSelection(undefined);
    setTool(tool === next ? undefined : next);
  };

  return { tool, selected, tapSquare, tapTool };
}
