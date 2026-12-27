import { useId } from 'react';
import { ToggleSwitch } from '../../../../../../../../../../../../../../../../../../shared/ToggleSwitch/ToggleSwitch';
import type { SourceTree } from '../../../../../../shared/SourceTree/SourceTree';
import { lineRemoval } from '../../../../shared/lineRemoval/lineRemoval';
import './RemoveLineOption.css';

type RemoveLineOptionProps = {
  source: SourceTree;
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
};

export function RemoveLineOption({
  source,
  checked,
  disabled,
  onChange,
}: RemoveLineOptionProps) {
  const id = useId();
  const hintId = useId();
  const { removedMovesText, hasLaterMoves, emptiesTree } = lineRemoval(source);

  return (
    <div className="remove-line-option">
      <label htmlFor={id} className="remove-line-option-label">
        Remove this line from existing move tree
      </label>
      <ToggleSwitch
        id={id}
        descriptionId={hintId}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <p id={hintId} className="remove-line-option-hint">
        {hasLaterMoves
          ? `Moves ${removedMovesText} to the new tree.`
          : `Removes ${removedMovesText}.`}
        {emptiesTree && ' The existing tree will be empty.'}
      </p>
    </div>
  );
}
