import type { MoveListItem } from '../../../../shared/MoveListItem/MoveListItem';
import { MoveButton } from '../../shared/MoveButton/MoveButton';
import './MoveRow.css';

type MoveRowProps = { row: Extract<MoveListItem, { kind: 'row' }> };

export function MoveRow({ row }: MoveRowProps) {
  return (
    <div className="move-list-row">
      <span className="move-list-number">{row.number}.</span>
      {row.white ? (
        <MoveButton move={row.white} />
      ) : (
        <span className="move-list-gap">…</span>
      )}
      {row.black && <MoveButton move={row.black} />}
    </div>
  );
}
