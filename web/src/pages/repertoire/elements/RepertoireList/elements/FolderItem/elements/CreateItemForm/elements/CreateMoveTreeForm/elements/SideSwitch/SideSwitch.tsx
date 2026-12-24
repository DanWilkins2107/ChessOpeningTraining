import { Side } from '../../../../../../../../../../../../shared/Side/Side';
import { PawnTile } from '../../../../../../../../shared/PawnTile/PawnTile';
import { SwitchSideIcon } from './elements/SwitchSideIcon/SwitchSideIcon';
import './SideSwitch.css';

const SIDES = {
  [Side.White]: { label: 'White', other: Side.Black },
  [Side.Black]: { label: 'Black', other: Side.White },
} as const;

type SideSwitchProps = {
  side: Side;
  onChange: (side: Side) => void;
};

export function SideSwitch({ side, onChange }: SideSwitchProps) {
  const current = SIDES[side];
  const label = `Playing ${current.label}, switch to ${SIDES[current.other].label}`;

  return (
    <div className="side-switch">
      <PawnTile side={side} bare />
      <button
        type="button"
        className="side-switch-button"
        title={label}
        aria-label={label}
        onClick={() => onChange(current.other)}
      >
        <SwitchSideIcon />
      </button>
    </div>
  );
}
