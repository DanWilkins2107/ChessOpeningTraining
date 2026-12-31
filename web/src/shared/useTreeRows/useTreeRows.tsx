import { useState, type ReactElement } from 'react';
import type { MoveTreeSummary } from '../MoveTreeSummary/MoveTreeSummary';
import './useTreeRows.css';

const BATCH_SIZE = 20;

export function useTreeRows(
  trees: MoveTreeSummary[],
  renderRow: (tree: MoveTreeSummary) => ReactElement,
  initialIds?: ReadonlySet<string>,
) {
  const [limit, setLimit] = useState(BATCH_SIZE);
  const rows = trees.slice(0, limit).map(renderRow);
  if (rows.length === trees.length) return rows;

  // Compare with the whole repertoire so moving a tree doesn't mark it as new.
  const added = initialIds
    ? trees.slice(limit).filter(({ id }) => !initialIds.has(id))
    : [];
  const shown = rows.length + added.length;
  if (shown < trees.length) {
    rows.push(
      <li key="show-more" className="tree-show-more">
        <button type="button" onClick={() => setLimit(limit + BATCH_SIZE)}>
          Show more ({shown} of {trees.length} shown)
        </button>
      </li>,
    );
  }
  return rows.concat(added.map(renderRow));
}
