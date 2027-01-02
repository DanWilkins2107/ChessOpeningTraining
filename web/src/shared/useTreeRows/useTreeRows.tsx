import {
  useState,
  type Dispatch,
  type MouseEvent,
  type ReactElement,
  type SetStateAction,
} from 'react';
import { flushSync } from 'react-dom';
import type { MoveTreeSummary } from '../MoveTreeSummary/MoveTreeSummary';
import './useTreeRows.css';

const BATCH_SIZE = 20;

export function useTreeRows(
  trees: MoveTreeSummary[],
  renderRow: (tree: MoveTreeSummary) => ReactElement,
  options: {
    initialIds?: ReadonlySet<string>;
    id?: string;
    rowLimitsByFolderId?: Record<string, number>;
    setRowLimitsByFolderId?: Dispatch<SetStateAction<Record<string, number>>>;
  } = {},
) {
  const own = useState<Record<string, number>>({});
  const {
    id = '',
    initialIds,
    rowLimitsByFolderId = own[0],
    setRowLimitsByFolderId = own[1],
  } = options;
  const limit = rowLimitsByFolderId[id] ?? BATCH_SIZE;
  const rows = trees.slice(0, limit).map(renderRow);
  if (rows.length === trees.length) return rows;

  const added = initialIds
    ? trees.slice(limit).filter(({ id }) => !initialIds.has(id))
    : [];

  function showMore({ currentTarget }: MouseEvent<HTMLButtonElement>) {
    const lastRow = currentTarget.closest('li')!.previousElementSibling!;
    flushSync(() =>
      setRowLimitsByFolderId((rowLimitsByFolderId) => ({
        ...rowLimitsByFolderId,
        [id]: limit + BATCH_SIZE,
      })),
    );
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
