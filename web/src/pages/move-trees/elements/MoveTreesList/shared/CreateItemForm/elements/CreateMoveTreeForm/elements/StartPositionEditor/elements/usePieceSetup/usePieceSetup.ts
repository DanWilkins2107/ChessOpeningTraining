import type { Piece } from '../../../../../../../../../../../../shared/pieces/pieces.constants';
import { useState } from 'react';
import { placeMoveOrRemovePiece } from './elements/placeMoveOrRemovePiece/placeMoveOrRemovePiece';
import { readPlacement } from '../../../../../../../../../../../../shared/readPlacement/readPlacement';
import type { SetupTool } from '../../shared/SetupTool/SetupTool';

export function usePieceSetup(fen: string, onChange: (fen: string) => void) {
  const [tool, setTool] = useState<SetupTool>();
  const [selected, setSelected] = useState<string>();
  const placement = readPlacement(fen);

  function changePosition(next: string) {
    setSelected(undefined);
    onChange(next);
  }

  function applyTool(held: SetupTool, square: string) {
    const piece = placement.get(square);
    if (held !== 'bin' && held !== piece)
      changePosition(placeMoveOrRemovePiece(fen, held, { to: square }));
    else if (piece)
      changePosition(placeMoveOrRemovePiece(fen, piece, { from: square }));
  }

  function selectOrMovePiece(square: string) {
    if (square === selected) setSelected(undefined);
    else if (selected) {
      const piece = placement.get(selected)!;
      changePosition(
        placeMoveOrRemovePiece(fen, piece, { from: selected, to: square }),
      );
    } else if (placement.has(square)) setSelected(square);
  }

  function tapSquare(square: string) {
    if (tool) applyTool(tool, square);
    else selectOrMovePiece(square);
  }

  function tapTool(next: SetupTool) {
    // The bin removes a piece already selected, rather than turning on.
    if (next === 'bin' && selected) {
      applyTool(next, selected);
      return;
    }
    setSelected(undefined);
    setTool(tool === next ? undefined : next);
  }

  function clearSelectionAndTool() {
    setSelected(undefined);
    setTool(undefined);
  }

  function drop({ piece, from }: { piece: Piece; from?: string }, to?: string) {
    if (from !== to)
      changePosition(placeMoveOrRemovePiece(fen, piece, { from, to }));
  }

  return {
    tool,
    selected,
    tapSquare,
    tapTool,
    changePosition,
    clearSelectionAndTool,
    drop,
  };
}
