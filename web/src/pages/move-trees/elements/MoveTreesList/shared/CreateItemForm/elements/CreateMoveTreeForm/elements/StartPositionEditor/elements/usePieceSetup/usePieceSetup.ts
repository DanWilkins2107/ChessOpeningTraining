import { useState } from 'react';
import { pieceLetterOn } from './elements/pieceLetterOn/pieceLetterOn';
import { placeMoveOrRemovePiece } from './elements/placeMoveOrRemovePiece/placeMoveOrRemovePiece';

export function usePieceSetup(fen: string, onChange: (fen: string) => void) {
  // What a tap on the board does: place this piece, by its FEN letter, or
  // remove one ('bin'). Without a tool, taps move the pieces already there.
  const [tool, setTool] = useState<string>();
  const [selected, setSelected] = useState<string>();

  // Any change to the position deselects.
  const changePosition = (next: string) => {
    setSelected(undefined);
    onChange(next);
  };

  const placeMoveOrRemove = (
    symbol: string,
    squares: { from?: string; to?: string },
  ) => changePosition(placeMoveOrRemovePiece(fen, symbol, squares));

  const applyTool = (held: string, square: string) => {
    const piece = pieceLetterOn(fen, square);
    if (held !== 'bin' && held !== piece)
      placeMoveOrRemove(held, { to: square });
    else if (piece) placeMoveOrRemove(piece, { from: square });
  };

  const selectOrMovePiece = (square: string) => {
    if (selected === square) setSelected(undefined);
    else if (selected) {
      // Only a square with a piece on it is ever selected.
      placeMoveOrRemove(pieceLetterOn(fen, selected)!, {
        from: selected,
        to: square,
      });
    } else if (pieceLetterOn(fen, square)) setSelected(square);
  };

  const tapSquare = (square: string) =>
    tool ? applyTool(tool, square) : selectOrMovePiece(square);

  const tapTool = (next: string) => {
    if (next === 'bin' && selected) {
      applyTool('bin', selected);
      return;
    }
    setSelected(undefined);
    setTool(tool === next ? undefined : next);
  };

  return { tool, selected, tapSquare, tapTool, changePosition };
}
