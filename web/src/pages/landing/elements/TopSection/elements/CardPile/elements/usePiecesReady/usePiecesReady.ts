import { useEffect, useState } from 'react';
import { PIECES } from '../../../../../../../../shared/pieces/pieces.constants';

// A stalled image must not hide the boards for good.
const GIVE_UP_MS = 4000;

const loadOrFail = (src: string) =>
  new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });

export function usePiecesReady() {
  const [piecesReady, setPiecesReady] = useState(false);

  useEffect(() => {
    const markReady = () => setPiecesReady(true);
    void Promise.all(
      Object.values(PIECES).map(({ image }) => loadOrFail(image)),
    ).then(markReady);
    const timer = setTimeout(markReady, GIVE_UP_MS);
    return () => clearTimeout(timer);
  }, []);

  return piecesReady;
}
