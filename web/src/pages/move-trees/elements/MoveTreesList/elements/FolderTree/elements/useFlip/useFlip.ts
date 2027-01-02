import { useLayoutEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import type { MoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import { keyOf } from './elements/keyOf/keyOf';
import { slide } from './elements/slide/slide';
import { treeRows } from './elements/treeRows/treeRows';

export function useFlip(
  folders: MoveTreeFolder[],
  moveTrees: MoveTreeSummary[],
) {
  const before = useRef<Map<string, DOMRect> | null>(null);

  useLayoutEffect(() => {
    const rects = before.current;
    before.current = null;
    if (rects === null) return;
    if (prefersReducedMotion()) return;
    for (const row of treeRows()) slide(row, rects.get(keyOf(row)));
  }, [folders, moveTrees]);

  return () => {
    before.current = new Map(
      treeRows().map((row) => [keyOf(row), row.getBoundingClientRect()]),
    );
  };
}
