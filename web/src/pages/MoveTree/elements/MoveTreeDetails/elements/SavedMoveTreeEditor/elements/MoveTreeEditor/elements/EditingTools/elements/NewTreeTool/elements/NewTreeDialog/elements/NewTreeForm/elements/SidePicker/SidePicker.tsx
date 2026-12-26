import { useId } from 'react';
import { PawnTile } from '../../../../../../../../../../../../../../../../../../shared/PawnTile/PawnTile';
import { Side } from '../../../../../../../../../../../../../../../../../../shared/Side/Side';
import './SidePicker.css';

const SIDES = [
  { value: Side.White, label: 'White' },
  { value: Side.Black, label: 'Black' },
];

type SidePickerProps = {
  side: Side;
  onChange: (side: Side) => void;
};

export function SidePicker({ side, onChange }: SidePickerProps) {
  const name = useId();

  return (
    <fieldset className="side-picker">
      <legend className="side-picker-legend">Side</legend>
      <div className="side-picker-options">
        {SIDES.map(({ value, label }) => (
          <label key={value} className="side-picker-option">
            <input
              className="side-picker-radio"
              type="radio"
              name={name}
              aria-label={label}
              checked={side === value}
              onChange={() => onChange(value)}
            />
            <PawnTile side={value} />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
