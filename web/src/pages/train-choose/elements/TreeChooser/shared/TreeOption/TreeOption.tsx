import { MoveTreeName } from '../../../../../../shared/MoveTreeName/MoveTreeName';
import type { MoveTreeSummary } from '../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import type { LearnedPercents } from '../LearnedPercents/LearnedPercents';
import { Tick } from '../Tick/Tick';
import { LearnedMeter } from './elements/LearnedMeter/LearnedMeter';
import './TreeOption.css';

export function TreeOption({
  moveTree,
  learned,
  chosen,
  onToggle,
}: {
  moveTree: MoveTreeSummary;
  learned: LearnedPercents;
  chosen: ReadonlySet<string>;
  onToggle: (moveTrees: MoveTreeSummary[]) => void;
}) {
  // Undefined for a tree added since the moves loaded.
  const percent = learned.get(moveTree.id);
  return (
    <li>
      <label className="tree-option">
        <MoveTreeName name={moveTree.name} side={moveTree.side} />
        {percent !== undefined && <LearnedMeter percent={percent} />}
        <Tick
          checked={chosen.has(moveTree.id)}
          onChange={() => onToggle([moveTree])}
        />
      </label>
    </li>
  );
}
