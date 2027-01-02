import {
  useState,
  type Dispatch,
  type MouseEvent,
  type ReactElement,
  type SetStateAction,
} from 'react';
import { flushSync } from 'react-dom';
import type { MoveTreeSummary } from '../MoveTreeSummary/MoveTreeSummary';
import { BATCH_SIZE } from './useTreeRows.constants';
import './useTreeRows.css';

export function useTreeRows(
  trees: MoveTreeSummary[],
  renderRow: (tree: MoveTreeSummary) => ReactElement,
  options: {
    initialIds?: ReadonlySet<string>;
    // For a section that unmounts, so its limit outlives it.
    id?: string;
    limits?: Record<string, number>;
    setLimits?: Dispatch<SetStateAction<Record<string, number>>>;
  } = {},
) {
  const own = useState<Record<string, number>>({});
  const { id = '', initialIds, limits = own[0], setLimits = own[1] } = options;
  const limit = limits[id] ?? BATCH_SIZE;
  const rows = trees.slice(0, limit).map(renderRow);
  if (rows.length === trees.length) return rows;

  // Compare with the whole repertoire so moving a tree doesn't mark it as new.
  const added = initialIds
    ? trees.slice(limit).filter(({ id }) => !initialIds.has(id))
    : [];

  function showMore({ currentTarget }: MouseEvent<HTMLButtonElement>) {
    const lastRow = currentTarget.closest('li')!.previousElementSibling!;
    flushSync(() =>
      setLimits((limits) => ({ ...limits, [id]: limit + BATCH_SIZE })),
    );
    // The new rows are above the button, so Tab would skip them.
    lastRow.nextElementSibling!.querySelector<HTMLElement>('a, input')!.focus();
  }

  const shown = rows.length + added.length;
  if (shown < trees.length) {
    rows.push(
      <li key="show-more" className="tree-show-more">
        <button type="button" onClick={showMore}>
          Show more ({shown} of {trees.length} shown)
        </button>
      </li>,
    );
  }
  return rows.concat(added.map(renderRow));
}
