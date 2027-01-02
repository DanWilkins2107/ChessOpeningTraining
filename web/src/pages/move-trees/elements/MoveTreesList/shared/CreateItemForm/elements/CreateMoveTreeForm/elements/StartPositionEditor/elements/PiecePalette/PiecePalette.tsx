import type { PointerEvent } from 'react';
import type { Piece } from '../../../../../../../../../../../../shared/pieces/pieces.constants';
import { BinIcon } from '../../../../../../../../../../../../shared/BinIcon/BinIcon';
import { Side } from '../../../../../../../../../../../../shared/Side/Side';
import type { SetupTool } from '../../shared/SetupTool/SetupTool';
import { BLACK_PIECES, WHITE_PIECES } from './PiecePalette.constants';
import './PiecePalette.css';

type PiecePaletteProps = {
  side: Side;
  tool?: SetupTool;
  onGrab: (event: PointerEvent, piece: Piece) => void;
  onTap: (tool: SetupTool) => void;
};

export function PiecePalette({ side, tool, onGrab, onTap }: PiecePaletteProps) {
  const pieces =
    side === Side.White
      ? [...WHITE_PIECES, ...BLACK_PIECES]
      : [...BLACK_PIECES, ...WHITE_PIECES];

  return (
    <div className="piece-palette">
      {pieces.map((piece) => (
        <button
          key={piece.name}
          type="button"
          className="piece-palette-tool piece-palette-piece"
          aria-label={`Place ${piece.name}`}
          aria-pressed={tool === piece}
          onPointerDown={(event) => onGrab(event, piece)}
          onClick={() => onTap(piece)}
        >
          <img
            className="piece-palette-image"
            src={piece.image}
            alt=""
            draggable={false}
          />
        </button>
      ))}
      <button
        type="button"
        className="piece-palette-tool piece-palette-bin"
        aria-label="Remove a piece"
        title="Remove a piece"
        aria-pressed={tool === 'bin'}
        onClick={() => onTap('bin')}
      >
        <BinIcon />
      </button>
    </div>
  );
}
