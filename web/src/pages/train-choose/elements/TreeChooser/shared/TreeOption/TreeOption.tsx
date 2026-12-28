import { LearnedMeter } from '../../../../../../shared/LearnedMeter/LearnedMeter';
import { MoveTreeName } from '../../../../../../shared/MoveTreeName/MoveTreeName';
import type { MoveTreeSummary } from '../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import { Tick } from '../Tick/Tick';
import './TreeOption.css';

export function TreeOption({
  moveTree,
  chosen,
  onToggle,
}: {
  moveTree: MoveTreeSummary;
  chosen: ReadonlySet<string>;
  onToggle: (moveTrees: MoveTreeSummary[]) => void;
}) {
  return (
    <li>
      <label className="tree-option">
        <MoveTreeName name={moveTree.name} side={moveTree.side} />
        <LearnedMeter name={moveTree.name} />
        <Tick
          checked={chosen.has(moveTree.id)}
          onChange={() => onToggle([moveTree])}
        />
      </label>
    </li>
  );
}
