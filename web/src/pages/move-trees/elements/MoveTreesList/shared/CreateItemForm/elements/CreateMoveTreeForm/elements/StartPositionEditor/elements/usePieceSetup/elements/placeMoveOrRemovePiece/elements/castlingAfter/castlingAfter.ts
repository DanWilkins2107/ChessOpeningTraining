import { castlingWithKingAndRookHome } from '../../../../../../../../shared/castlingWithKingAndRookHome/castlingWithKingAndRookHome';

export function castlingAfter(fen: string, board: string): string {
  const allowed = fen.split(' ')[2];
  const possibleBefore = castlingWithKingAndRookHome(fen);
  const rights = castlingWithKingAndRookHome(board).filter(
    (right) => allowed.includes(right) || !possibleBefore.includes(right),
  );
  return rights.join('') || '-';
}
