import type { SourceTree } from '../../../../../../shared/SourceTree/SourceTree';
import { lineRemoval } from '../../../../shared/lineRemoval/lineRemoval';
import { SwitchOption } from '../SwitchOption/SwitchOption';

type RemoveLineOptionProps = {
  source: SourceTree;
  keepEarlier: boolean;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function RemoveLineOption({
  source,
  keepEarlier,
  checked,
  onChange,
}: RemoveLineOptionProps) {
  const { movesAfter, removed, emptiesTree } = lineRemoval(source, keepEarlier);
  // Nothing to move: the existing tree keeps the earlier moves.
  if (!keepEarlier && movesAfter === 0) return null;

  let hint = `Removes ${removed}.`;
  if (movesAfter > 0) hint = `Moves ${removed} to the new tree.`;
  if (emptiesTree) hint += ' The existing tree will be empty.';

  return (
    <SwitchOption
      label={`Remove ${keepEarlier ? 'this line' : 'later moves'} from existing move tree`}
      hint={hint}
      checked={checked}
      onChange={onChange}
    />
  );
}
