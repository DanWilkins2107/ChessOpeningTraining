import './PromotionPicker.css';
import type { Color, PieceSymbol } from 'chess.ts';
import { PIECES } from '../../../../../../shared/pieces/pieces.constants';
import { PROMOTION_CHOICES } from './PromotionPicker.constants';

type PromotionPickerProps = {
  color: Color;
  onPick: (piece: PieceSymbol) => void;
  onCancel: () => void;
};

export function PromotionPicker({
  color,
  onPick,
  onCancel,
}: PromotionPickerProps) {
  return (
    <div
      role="dialog"
      aria-label="Promote pawn"
      className="promotion-picker"
      onPointerDown={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onCancel();
      }}
    >
      <div className="promotion-picker-backdrop" onClick={onCancel} />
      <div className="promotion-picker-bar">
        {PROMOTION_CHOICES.map(({ piece, name }, index) => (
          <button
            key={piece}
            type="button"
            className="promotion-picker-choice"
            aria-label={`Promote to ${name}`}
            autoFocus={index === 0}
            onClick={() => onPick(piece)}
          >
            <img
              src={PIECES[color === 'w' ? piece.toUpperCase() : piece].image}
              alt=""
            />
          </button>
        ))}
      </div>
    </div>
  );
}
