import { useState, type ReactNode } from 'react';
import type { MoveTreeSummary } from './MoveTreeSummary/MoveTreeSummary';
import './TreeBatch.css';

export function TreeBatch({ trees, children }: {
  trees: MoveTreeSummary[];
  children: (tree: MoveTreeSummary) => ReactNode;
}) {
  const [limit, setLimit] = useState(50);
  const [initial] = useState(() => new Set(trees.map(tree => tree.id)));
  const extra = trees.slice(limit).filter(tree => !initial.has(tree.id));
  const shown = limit + extra.length;

  return <>
    {trees.slice(0, limit).map(children)}
    {shown < trees.length && (
      <li className="tree-batch">
        <button type="button" onClick={() => setLimit(limit + 50)}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Show more
        </button>
        <span>{shown} of {trees.length} shown</span>
      </li>
    )}
    {extra.map(children)}
  </>;
}
