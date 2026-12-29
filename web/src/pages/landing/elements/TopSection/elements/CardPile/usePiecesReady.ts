import { useEffect, useState } from 'react';
import { PIECES } from '../../../../../../shared/pieces/pieces.constants';

// A slow or failed image must not hide the boards for good.
const GIVE_UP_MS = 4000;

const loadPiece = (src: string) => {
  const image = new Image();
  image.src = src;
  return image.decode();
};

// Starts with the script, so it doesn't wait for the page to render.
const piecesLoaded = Promise.allSettled(
  Object.values(PIECES).map(({ image }) => loadPiece(image)),
);

export function usePiecesReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const show = () => setReady(true);
    void piecesLoaded.then(show);
    const timer = setTimeout(show, GIVE_UP_MS);
    return () => clearTimeout(timer);
  }, []);

  return ready;
}
