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
      <svg className="side-switch-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path d="M8 16H3v5" />
      </svg>
      <img className="side-switch-pawn" src={current.pawn.image} alt="" />
    </button>
  );
}
