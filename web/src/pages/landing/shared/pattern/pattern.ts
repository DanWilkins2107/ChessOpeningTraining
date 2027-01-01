import { linePosition } from '../../../../shared/linePosition/linePosition';

export type Pattern = ReturnType<typeof pattern>;

export const pattern = (
  name: string,
  text: string,
  fen: string,
  move: string,
  movedTo: string,
  attackedSquares: string[],
) => ({
  name,
  text,
  before: linePosition([], fen),
  after: linePosition([move], fen),
  movedTo,
  attackedSquares,
});
