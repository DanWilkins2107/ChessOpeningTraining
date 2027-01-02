import { useQuery } from '@tanstack/react-query';
import { Chess } from 'chess.ts';
import { positionKey } from '../../../../../../../../../../../../shared/positionKey/positionKey';
import { fetchBookMovesAfterPause } from './elements/fetchBookMovesAfterPause/fetchBookMovesAfterPause';
import { BOOK_MOVES_QUERY_KEY } from './useBookMoves.constants';

export function useBookMoves(line: string[], startFen?: string | null) {
  const chess = new Chess(startFen ?? undefined);
  for (const san of line) chess.move(san);
  const position = positionKey(chess);

  return useQuery({
    queryKey: [BOOK_MOVES_QUERY_KEY, position],
    queryFn: ({ signal }) => fetchBookMovesAfterPause(position, signal),
    staleTime: Infinity,
    gcTime: Infinity,
  });
}
