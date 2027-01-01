import { useId } from 'react';
import { PawnTile } from '../../../../../../../../../../../../shared/PawnTile/PawnTile';
import { TURNS } from './TurnPicker.constants';
import './TurnPicker.css';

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
