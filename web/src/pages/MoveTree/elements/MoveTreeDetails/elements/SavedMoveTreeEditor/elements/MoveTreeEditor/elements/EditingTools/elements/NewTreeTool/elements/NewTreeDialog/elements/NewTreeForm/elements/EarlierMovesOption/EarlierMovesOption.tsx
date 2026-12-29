import { firstPly } from '../../../../../../../../../../../../../../../../../../shared/firstPly/firstPly';
import type { SourceTree } from '../../../../../../shared/SourceTree/SourceTree';
import { lineMoveName } from '../../../../shared/lineMoveName/lineMoveName';
import { SwitchOption } from '../../shared/SwitchOption/SwitchOption';

type EarlierMovesOptionProps = {
  source: SourceTree;
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
};

export function EarlierMovesOption({
  source: { line, startFen },
  checked,
  disabled,
  onChange,
}: EarlierMovesOptionProps) {
  const moveName = lineMoveName(line, startFen);
  const firstMoveNumber = Math.floor(firstPly(startFen) / 2) + 1;

  return (
    <SwitchOption
      label="Include earlier moves"
      hint={
        checked
          ? `Starts at move ${firstMoveNumber} and includes the moves to ${moveName}.`
          : `Starts from the position after ${moveName}.`
      }
      checked={checked}
      disabled={disabled}
      onChange={onChange}
    />
  );
}
