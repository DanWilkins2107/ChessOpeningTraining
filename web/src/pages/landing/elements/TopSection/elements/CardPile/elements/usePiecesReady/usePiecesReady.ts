import { useEffect, useState } from 'react';
import { PIECES } from '../../../../../../../../shared/pieces/pieces.constants';
import { loadOrFail } from './elements/loadOrFail/loadOrFail';
import { GIVE_UP_MS } from './usePiecesReady.constants';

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
