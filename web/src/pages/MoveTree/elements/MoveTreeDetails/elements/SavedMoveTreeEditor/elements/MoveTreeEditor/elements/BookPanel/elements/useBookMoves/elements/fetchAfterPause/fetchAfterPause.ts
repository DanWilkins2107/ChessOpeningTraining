import { fetchBookMoves } from './elements/fetchBookMoves/fetchBookMoves';
import { PAUSE_BEFORE_REQUEST_MS } from './fetchAfterPause.constants';

export async function fetchAfterPause(position: string, signal: AbortSignal) {
  // Lichess limits how often it can be asked. Moving on aborts the signal, so
  // positions stepped straight past are never requested.
  await new Promise((resolve) => setTimeout(resolve, PAUSE_BEFORE_REQUEST_MS));
  signal.throwIfAborted();
  return fetchBookMoves(position, signal);
}
