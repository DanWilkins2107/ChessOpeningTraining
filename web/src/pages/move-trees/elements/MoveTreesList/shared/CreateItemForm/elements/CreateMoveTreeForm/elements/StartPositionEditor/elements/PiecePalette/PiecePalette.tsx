import type { PointerEvent } from 'react';
import { BinIcon } from '../../../../../../../BinIcon/BinIcon';
import { PIECES } from '../../../../../../../../../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../../../../../../../../../shared/Side/Side';
import './PiecePalette.css';

const WHITE = ['K', 'Q', 'R', 'B', 'N', 'P'];
const BLACK = ['k', 'q', 'r', 'b', 'n', 'p'];

type PiecePaletteProps = {
  // Whose pieces come first.
  side: Side;
  // A piece's FEN letter, or 'bin'.
  tool?: string;
  onTap: (tool: string) => void;
  onGrab: (event: PointerEvent, symbol: string) => void;
};

export function PiecePalette({ side, tool, onTap, onGrab }: PiecePaletteProps) {
  const symbols =
    side === Side.White ? [...WHITE, ...BLACK] : [...BLACK, ...WHITE];

  return (
    <div className="piece-palette">
      {symbols.map((symbol) => (
        <button
          key={symbol}
          type="button"
          className="piece-palette-tool piece-palette-piece"
          aria-label={`Place ${PIECES[symbol].name}`}
          aria-pressed={tool === symbol}
          onPointerDown={(event) => onGrab(event, symbol)}
          onClick={() => onTap(symbol)}
        >
          <img
            className="piece-palette-image"
            src={PIECES[symbol].image}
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
