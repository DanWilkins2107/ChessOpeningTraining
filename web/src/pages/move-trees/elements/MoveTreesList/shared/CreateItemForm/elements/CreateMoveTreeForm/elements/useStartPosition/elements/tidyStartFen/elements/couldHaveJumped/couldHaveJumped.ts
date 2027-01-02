import { PAWN_JUMPS } from './couldHaveJumped.constants';
import type { readPlacement } from '../../../../../../../../../../../../../../shared/readPlacement/readPlacement';

export function couldHaveJumped(
  placement: ReturnType<typeof readPlacement>,
  turn: string,
  file: string,
): boolean {
  const { pawn, landsOn, empty } = PAWN_JUMPS[turn];
  return (
    placement.get(`${file}${landsOn}`)?.name === pawn &&
    empty.every((rank) => !placement.has(`${file}${rank}`))
  );
}
