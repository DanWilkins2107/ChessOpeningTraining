import { useState, type ReactNode } from 'react';
import type { MoveTreeSummary } from './MoveTreeSummary/MoveTreeSummary';
import './TreeBatch.css';

export function TreeBatch({ trees, children }: {
  trees: MoveTreeSummary[];
  children: (tree: MoveTreeSummary) => ReactNode;
}) {
  const [limit, setLimit] = useState(20);
  const [initial] = useState(() => new Set(trees.map(tree => tree.id)));
  const extra = trees.slice(limit).filter(tree => !initial.has(tree.id));
  const shown = limit + extra.length;

  return <>
    {trees.slice(0, limit).map(children)}
    {shown < trees.length && (
      <li className="tree-batch">
        <button type="button" onClick={() => setLimit(limit + 20)}>
          Show more ({shown} of {trees.length} shown)
        </button>
      </li>
    )}
    {extra.map(children)}
  </>;
}
