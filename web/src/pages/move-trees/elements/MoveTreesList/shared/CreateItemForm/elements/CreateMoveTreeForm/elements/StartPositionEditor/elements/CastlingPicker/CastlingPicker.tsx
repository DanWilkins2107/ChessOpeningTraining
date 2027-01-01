import { PawnTile } from '../../../../../../../../../../../../shared/PawnTile/PawnTile';
import { castlingWithKingAndRookHome } from '../../../../shared/castlingWithKingAndRookHome/castlingWithKingAndRookHome';
import { Side } from '../../../../../../../../../../../../shared/Side/Side';
import './CastlingPicker.css';

const ROWS = [
  {
    side: Side.White,
    options: [
      {
        right: 'K',
        visibleLabel: 'Kingside',
        accessibleLabel: 'White kingside',
      },
      {
        right: 'Q',
        visibleLabel: 'Queenside',
        accessibleLabel: 'White queenside',
      },
    ],
  },
  {
    side: Side.Black,
    options: [
      {
        right: 'k',
        visibleLabel: 'Kingside',
        accessibleLabel: 'Black kingside',
      },
      {
        right: 'q',
        visibleLabel: 'Queenside',
        accessibleLabel: 'Black queenside',
      },
    ],
  },
];

type CastlingPickerProps = {
  fen: string;
  // The castling allowed, as FEN letters.
  onChange: (castling: string[]) => void;
};

export function CastlingPicker({ fen, onChange }: CastlingPickerProps) {
  const possible = castlingWithKingAndRookHome(fen);
  const castling = fen.split(' ')[2];
  const isAllowed = (right: string) =>
    possible.includes(right) && castling.includes(right);
  const toggle = (right: string) =>
    onChange(
      possible.filter((other) =>
        other === right ? !isAllowed(right) : isAllowed(other),
      ),
    );

  return (
    <fieldset className="castling-picker">
      <legend className="castling-picker-legend">Castling allowed</legend>
      {ROWS.map(({ side, options }) => (
        <div key={side} className="castling-picker-row">
          <PawnTile side={side} bare />
          {options.map(({ right, visibleLabel, accessibleLabel }) => (
            <label key={right} className="castling-picker-option">
              <input
                className="castling-picker-checkbox"
                type="checkbox"
                aria-label={accessibleLabel}
                disabled={!possible.includes(right)}
                checked={isAllowed(right)}
                onChange={() => toggle(right)}
              />
              {visibleLabel}
            </label>
          ))}
        </div>
      ))}
    </fieldset>
  );
}
