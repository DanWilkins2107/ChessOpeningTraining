import { useLayoutEffect, useRef } from 'react';
import type { RepertoireFolder } from '../../../../../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';

const ROWS = '[data-tree-row="folder"], [data-tree-row="move_tree"]';
const SLIDE = { duration: 200, easing: 'cubic-bezier(0.2, 0, 0, 1)' };

const keyOf = ({ dataset }: HTMLElement) =>
  `${dataset.treeRow}:${dataset.treeId}`;

const treeRows = () => [...document.querySelectorAll<HTMLElement>(ROWS)];

// Slides tree rows from where they were to where the next change of the
// repertoire puts them. Returns the function that notes where they are now.
export function useFlip(
  folders: RepertoireFolder[],
  moveTrees: RepertoireMoveTree[],
) {
  const before = useRef<Map<string, DOMRect> | null>(null);

  useLayoutEffect(() => {
    const rects = before.current;
    before.current = null;
    if (rects === null) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const row of treeRows()) slide(row, rects.get(keyOf(row)));
  }, [folders, moveTrees]);

  return () => {
    before.current = new Map(
      treeRows().map((row) => [keyOf(row), row.getBoundingClientRect()]),
    );
  };
}

function slide(row: HTMLElement, from: DOMRect | undefined) {
  if (from === undefined) return;
  const to = row.getBoundingClientRect();
  const dx = from.left - to.left;
  const dy = from.top - to.top;
  if (dx === 0 && dy === 0) return;
  row.animate(
    [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
    SLIDE,
  );
}
