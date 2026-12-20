// fallow-ignore-file unused-file -- 29e35967 2027-01-29 landed ahead of showing create move tree in the repertoire (dda98ea4), its first consumer.
import { useId } from 'react';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import './SidePicker.css';

type Side = RepertoireMoveTree['side'];

const SIDES = [
  { side: 'white', label: 'White', pawn: PIECES.P },
  { side: 'black', label: 'Black', pawn: PIECES.p },
] as const;

type SidePickerProps = {
  side: Side;
  onChange: (side: Side) => void;
};

export function SidePicker({ side, onChange }: SidePickerProps) {
  const name = useId();

  return (
    <div className="side-picker" role="radiogroup" aria-label="Side">
      {SIDES.map((option) => (
        <label
          key={option.side}
          className="side-picker-option"
          title={option.label}
        >
          <input
            type="radio"
            name={name}
            value={option.side}
            checked={side === option.side}
            aria-label={option.label}
            onChange={() => onChange(option.side)}
          />
          <img src={option.pawn.image} alt="" />
        </label>
      ))}
    </div>
  );
}
