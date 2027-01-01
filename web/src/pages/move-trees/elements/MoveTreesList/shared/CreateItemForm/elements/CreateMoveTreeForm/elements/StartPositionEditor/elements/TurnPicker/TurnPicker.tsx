import { useId } from 'react';
import { PawnTile } from '../../../../../../../../../../../../shared/PawnTile/PawnTile';
import { Side } from '../../../../../../../../../../../../shared/Side/Side';
import './TurnPicker.css';

const TURNS = [
  { value: 'w', label: 'White moves next', side: Side.White },
  { value: 'b', label: 'Black moves next', side: Side.Black },
];

type TurnPickerProps = {
  // As in a FEN: 'w' or 'b'.
  turn: string;
  onChange: (turn: string) => void;
};

export function TurnPicker({ turn, onChange }: TurnPickerProps) {
  const name = useId();

  return (
    <fieldset className="turn-picker">
      <legend className="turn-picker-legend">Next to move</legend>
      {TURNS.map(({ value, label, side }) => (
        <label key={value} className="turn-picker-option">
          <input
            className="turn-picker-radio"
            type="radio"
            name={name}
            aria-label={label}
            checked={turn === value}
            onChange={() => onChange(value)}
          />
          <PawnTile side={side} bare />
        </label>
      ))}
    </fieldset>
  );
}
