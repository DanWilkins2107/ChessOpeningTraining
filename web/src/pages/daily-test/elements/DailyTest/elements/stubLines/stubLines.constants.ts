import { Side } from '../../../../../../shared/Side/Side';
import type { TestLine } from '../../shared/TestLine/TestLine';

const line = (
  name: string,
  side: Side,
  moves: string,
  startPly: number,
): TestLine => ({ name, side, moves: moves.split(' '), startPly });

// TODO 5fe722b7 2027-02-25: replace with the lines the start-daily-test edge function returns.
export const STUB_LINES: TestLine[] = [
  line('Scotch Game', Side.White, 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', 0),
  line('Caro-Kann', Side.Black, 'e4 c6 d4 d5 e5 Bf5', 1),
  line('Italian Game', Side.White, 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3', 4),
  line(
    'Scotch Game',
    Side.White,
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5',
    6,
  ),
  line('Slav Defence', Side.Black, 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5', 5),
  line('Alapin Sicilian', Side.White, 'e4 c5 c3 d5 exd5 Qxd5 d4', 2),
  line('Caro-Kann', Side.Black, 'e4 c6 Nc3 d5 Nf3 Bg4', 3),
  line('French Advance', Side.White, 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3', 4),
  line('Slav Defence', Side.Black, 'd4 d5 c4 c6 Nc3 Nf6 e3 e6', 3),
  line('Vienna Game', Side.White, 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3', 2),
];
