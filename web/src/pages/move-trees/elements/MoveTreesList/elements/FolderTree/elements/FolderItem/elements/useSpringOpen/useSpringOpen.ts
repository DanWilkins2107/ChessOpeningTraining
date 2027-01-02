import { useEffect } from 'react';
import { useTreeDrag } from '../../../../shared/useTreeDrag/useTreeDrag';
import { SPRING_OPEN_MS } from './useSpringOpen.constants';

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
