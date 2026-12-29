import { useEffect, useState } from 'react';
import { PIECES } from '../../../../../../../../shared/pieces/pieces.constants';

// A stalled image must not hide the boards for good.
const GIVE_UP_MS = 4000;

const settled = (src: string) =>
  new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });

export function usePiecesReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const show = () => setReady(true);
    void Promise.all(
      Object.values(PIECES).map(({ image }) => settled(image)),
    ).then(show);
    const timer = setTimeout(show, GIVE_UP_MS);
    return () => clearTimeout(timer);
  }, []);

  return ready;
}
