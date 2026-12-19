import type { MoveNode } from '../../../../elements/MoveNode/MoveNode';
import { playMove } from '../../../../elements/playMove/playMove';

// Prototype only: a hard-coded Italian Game with sidelines, enough to overflow the panel.
const LINES = [
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5 Re1 h6 h3 Be6 Bxe6 fxe6 Nbd2 Qe8 Nf1 Qg6 Ng3 Kh7 Be3 Bxe3 Rxe3 Nd7 d4 exd4 cxd4 Nb4 Qb3 Rf7 Rae1 Raf8',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 Bb5 Ne4 cxd4 Bb6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6 O-O d6 a4 Ba7 Re1 O-O h3 h6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d6 cxd4 Bb6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 a6 Nc3 Nf6',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ncb4',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kxf2 Nxe4+',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1 d6 a4 Na5',
  'e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6 d5 Nb8',
  'e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 dxe5 Nxe5 Nxe5 Bxd1 Bxf7+ Ke7 Bg5#',
  'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7',
  'e4 e5 Nf3 d6 d4 Nd7 Bc4 c6 O-O Be7',
  'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6',
  'e4 c5 Nf3 d6 c3 Nf6 Be2 Nc6',
];

export const DEMO_TREE = LINES.reduce<MoveNode[]>((tree, line) => {
  let state = { tree, line: [] as string[] };
  for (const san of line.split(' '))
    state = playMove(state.tree, state.line, san) ?? state;
  return state.tree;
}, []);

export const DEMO_LINE = 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5'.split(
  ' ',
);
