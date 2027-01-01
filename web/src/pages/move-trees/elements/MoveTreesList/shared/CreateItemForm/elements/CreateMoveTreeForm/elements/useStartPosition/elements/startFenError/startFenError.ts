import { isSaveableFen } from '../../shared/isSaveableFen/isSaveableFen';
import { PROBLEMS } from './startFenError.constants';

export function startFenError(typed: string): string | undefined {
  if (!isSaveableFen(typed)) return 'Please enter a valid FEN.';

  const [board, turn] = typed.trim().split(/\s+/);
  return PROBLEMS.find(({ found }) => found(board, turn))?.message;
}
