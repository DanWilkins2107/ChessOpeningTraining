import { useQuery } from '@tanstack/react-query';
import { Chess } from 'chess.ts';
import { positionKey } from '../../../../../../../../../../../../shared/positionKey/positionKey';
import { fetchBookMoves } from './elements/fetchBookMoves/fetchBookMoves';
import {
  BOOK_MOVES_QUERY_KEY,
  PAUSE_BEFORE_REQUEST_MS,
} from './useBookMoves.constants';

async function fetchAfterPause(position: string, signal: AbortSignal) {
  // Lichess limits how often it can be asked. Moving on aborts the signal, so
  // positions stepped straight past are never requested.
  await new Promise((resolve) => setTimeout(resolve, PAUSE_BEFORE_REQUEST_MS));
  signal.throwIfAborted();
  return fetchBookMoves(position, signal);
}

export function useBookMoves(line: string[], startFen?: string | null) {
  const chess = new Chess(startFen ?? undefined);
  for (const san of line) chess.move(san);
  const position = positionKey(chess.fen());

  return useQuery({
    queryKey: [BOOK_MOVES_QUERY_KEY, position],
    queryFn: ({ signal }) => fetchAfterPause(position, signal),
    staleTime: Infinity,
    gcTime: Infinity,
  });
}
