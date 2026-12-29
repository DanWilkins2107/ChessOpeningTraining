import type { SourceTree } from '../../../../../../shared/SourceTree/SourceTree';
import { lineRemoval } from '../../../../shared/lineRemoval/lineRemoval';
import { SwitchOption } from '../../shared/SwitchOption/SwitchOption';

type RemoveFromExistingTreeOptionProps = {
  source: SourceTree;
  includeEarlierMoves: boolean;
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
};

export function RemoveFromExistingTreeOption({
  source,
  includeEarlierMoves,
  checked,
  disabled,
  onChange,
}: RemoveFromExistingTreeOptionProps) {
  const {
    linesToFirstRemovedMoves,
    removedMovesText,
    hasLaterMoves,
    emptiesTree,
  } = lineRemoval(source, includeEarlierMoves);
  if (linesToFirstRemovedMoves.length === 0) return null;

  const removal = hasLaterMoves
    ? `Moves ${removedMovesText} to the new tree.`
    : `Removes ${removedMovesText}.`;

  return (
    <SwitchOption
      label={`Remove ${includeEarlierMoves ? 'this line' : 'later moves'} from existing move tree`}
      hint={
        emptiesTree ? `${removal} The existing tree will be empty.` : removal
      }
      checked={checked}
      disabled={disabled}
      onChange={onChange}
    />
  );
}
