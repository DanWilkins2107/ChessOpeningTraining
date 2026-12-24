import { useEffect } from 'react';
import { useTreeDrag } from '../../../../shared/useTreeDrag/useTreeDrag';

const SPRING_OPEN_MS = 600;

// A move tree held over a closed folder opens it, to drop among its trees.
export function useSpringOpen(
  folderId: string,
  expanded: boolean,
  setExpanded: (expanded: boolean) => void,
) {
  const { drop } = useTreeDrag();
  const held = !expanded && drop?.mode === 'into' && drop.targetId === folderId;

  useEffect(() => {
    if (!held) return;
    const timer = setTimeout(() => setExpanded(true), SPRING_OPEN_MS);
    return () => clearTimeout(timer);
  }, [held, setExpanded]);
}
