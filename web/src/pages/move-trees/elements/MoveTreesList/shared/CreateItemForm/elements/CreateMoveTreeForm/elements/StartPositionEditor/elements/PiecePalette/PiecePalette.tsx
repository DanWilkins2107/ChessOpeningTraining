import type { PointerEvent } from 'react';
import type { Piece } from '../../../../../../../../../../../../shared/pieces/pieces.constants';
import { BinIcon } from '../../../../../../../../../../../../shared/BinIcon/BinIcon';
import { PIECES } from '../../../../../../../../../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../../../../../../../../../shared/Side/Side';
import type { SetupTool } from '../../shared/SetupTool/SetupTool';
import './PiecePalette.css';

const WHITE = [...'KQRBNP'].map((letter) => PIECES[letter]);
const BLACK = [...'kqrbnp'].map((letter) => PIECES[letter]);

type PiecePaletteProps = {
  side: Side;
  tool?: SetupTool;
  onGrab: (event: PointerEvent, piece: Piece) => void;
  onTap: (tool: SetupTool) => void;
};

export function PiecePalette({ side, tool, onGrab, onTap }: PiecePaletteProps) {
  const pieces =
    side === Side.White ? [...WHITE, ...BLACK] : [...BLACK, ...WHITE];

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
