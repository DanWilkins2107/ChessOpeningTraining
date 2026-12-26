import { useId } from 'react';
import { ToggleSwitch } from '../../../../../../../../../../../../../../../../../../shared/ToggleSwitch/ToggleSwitch';
import type { SourceTree } from '../../../../../../shared/SourceTree/SourceTree';
import { lineMoveName } from '../lineMoveName/lineMoveName';
import { lineRemoval } from '../../../../shared/lineRemoval/lineRemoval';
import './RemoveLineOption.css';

type RemoveLineOptionProps = {
  source: SourceTree;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function RemoveLineOption({
  source,
  checked,
  onChange,
}: RemoveLineOptionProps) {
  const id = useId();
  const { movesAfter, removed, emptiesTree } = lineRemoval(source);
  const blocked = movesAfter > 0;

  let hint = `Removes ${removed}. Moves used by other lines stay.`;
  if (emptiesTree) hint = "It's the only line, so the tree will be empty.";
  if (blocked)
    hint = `Not available: the ${movesAfter === 1 ? 'move' : `${movesAfter} moves`} after ${lineMoveName(source.line)} would be lost.`;

  return (
    <fieldset className="remove-line-option" disabled={blocked}>
      <label htmlFor={id} className="remove-line-option-label">
        Remove this line from {source.name}
      </label>
      <ToggleSwitch id={id} checked={checked} onChange={onChange} />
      <p className="remove-line-option-hint">{hint}</p>
    </fieldset>
  );
}
