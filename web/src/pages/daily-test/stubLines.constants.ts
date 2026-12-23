import type { Side } from '../../shared/Side/Side';

type StubLine = {
  name: string;
  side: Side;
  moves: string[];
  startPly: number;
};

const line = (
  name: string,
  side: Side,
  moves: string,
  startPly: number,
): StubLine => ({ name, side, moves: moves.split(' '), startPly });

// Faked: the real lines come from the user's move trees.
export const STUB_LINES: StubLine[] = [
  line('Scotch Game', 'white', 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', 0),
  line('Caro-Kann', 'black', 'e4 c6 d4 d5 e5 Bf5', 1),
  line('Italian Game', 'white', 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3', 4),
  line(
    'Scotch Game',
    'white',
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5',
    6,
  ),
  line('Slav Defence', 'black', 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5', 5),
  line('Alapin Sicilian', 'white', 'e4 c5 c3 d5 exd5 Qxd5 d4', 2),
  line('Caro-Kann', 'black', 'e4 c6 Nc3 d5 Nf3 Bg4', 3),
  line('French Advance', 'white', 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3', 4),
  line('Slav Defence', 'black', 'd4 d5 c4 c6 Nc3 Nf6 e3 e6', 3),
  line('Vienna Game', 'white', 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3', 2),
];
