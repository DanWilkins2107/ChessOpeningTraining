import { useEffect, useRef } from 'react';
import { scrollPanelToMove } from './elements/scrollPanelToMove/scrollPanelToMove';

export function useScrollToCurrentMove(currentKey: string, movesKey: string) {
  const currentMove = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (currentMove.current) scrollPanelToMove(currentMove.current);
  }, [currentKey, movesKey]);

  return currentMove;
}
