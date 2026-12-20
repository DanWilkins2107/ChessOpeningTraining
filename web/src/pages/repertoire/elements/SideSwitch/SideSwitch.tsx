// fallow-ignore-file unused-file -- 29e35967 2027-01-29 landed ahead of showing create move tree in the repertoire (dda98ea4), its first consumer.
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import './SideSwitch.css';

type Side = RepertoireMoveTree['side'];

const SIDES = {
  white: { label: 'White', pawn: PIECES.P, other: 'black' },
  black: { label: 'Black', pawn: PIECES.p, other: 'white' },
} as const;

type SideSwitchProps = {
  side: Side;
  onChange: (side: Side) => void;
};

export function SideSwitch({ side, onChange }: SideSwitchProps) {
  const current = SIDES[side];
  const label = `Playing ${current.label}, switch to ${SIDES[current.other].label}`;

  return (
    <button
      type="button"
      className="side-switch"
      title={label}
      aria-label={label}
      onClick={() => onChange(current.other)}
    >
      <img className="side-switch-pawn" src={current.pawn.image} alt="" />
      <svg
        className="side-switch-rotate"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M20 12a8 8 0 1 1-2.34-5.66" />
        <path d="M20 4v4.5h-4.5" />
      </svg>
    </button>
  );
}
