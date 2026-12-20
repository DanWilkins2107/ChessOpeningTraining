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
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4',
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

// Prototype only: a Giuoco Piano file with a branch at nearly every move, nested deep.
const BUSY_LINES = [
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5 Re1 h6 h3 Be6 Bxe6 fxe6 Nbd2 Qe8',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5 Re1 h6 Nbd2 Be6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a6 b4 Ba7 Re1 Ne7',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 Kh8 Re1 Ng8',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Bb3 a6 Nbd2 Ba7 h3 Ne7',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 a4 Ba7 Re1 O-O h3 h6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Bb3 Ba7 Nbd2 O-O',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 b4 Bb6 a4 a5 b5 Ne7',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6 O-O d6 a4 Ba7',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 O-O O-O d5 exd5 Nxd5 a4 a6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7 O-O O-O Rfe1 c6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Na5 Qa4+ Nc6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 Bxf7+ Kxf7 Qb3+ d5 Ne5+ Kf6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5 Bf6 Re1 Ne7',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Kf1 d5 exd5 Nxd5',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 d5 Ne7 e5 Ng4',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 Bb5 Ne4 cxd4 Bb6 Nc3 O-O',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 Ne4 Bd5 Nxf2 Kxf2 dxc3+',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 O-O Nxe4 cxd4 d5',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 dxe5 Ng4 O-O O-O',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4 Bb6 d3 d6 a4 a6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Qe7 d4 Bb6 O-O d6 a4 a6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4 Bb6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 O-O',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d6 cxd4 Bb6',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Be2 exd4',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 a6 Nc3 Nf6',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 d3 h6 Nf3 e4',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 c3 b5',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kxf2 Nxe4+',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1 d6 a4 Na5',
  'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 d6',
  'e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6 d5 Nb8',
  'e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 dxe5 Nxe5 Nxe5 Bxd1 Bxf7+ Ke7 Bg5#',
  'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7',
  'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6',
  'e4 c5 Nf3 d6 c3 Nf6 Be2 Nc6',
  'e4 e6 d4 d5 Nd2 c5',
];

const build = (lines: string[]) =>
  lines.reduce<MoveNode[]>((tree, line) => {
    let state = { tree, line: [] as string[] };
    for (const san of line.split(' ')) {
      const next = playMove(state.tree, state.line, san);
      if (!next) break;
      state = next;
    }
    return state.tree;
  }, []);

export const BUSY_TREE = build(BUSY_LINES);

export const BUSY_LINE =
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Na5'.split(
    ' ',
  );

// Prototype only: sidelines nested 10 deep, to show where rows give way to inline text.
// The moves past the main line are filler, picked by script.
const DEEP_LINES = [
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5 Re1 h6 h3 Be6 Bxe6 fxe6 Nbd2 Qe8 Nf1 Qg6 Ng3 Kh7',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Na5 g3 Be3 Nh4 h5 b4 g5 Rg1 Nxc4 Ba3',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Na5 g3 Be3 Ng1 a6 a3 c5 Bxf7+ Kf8 dxe3 h5 Be8 Ne7',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Na5 g3 Be3 Ng1 f5 Na3 Bd4 cxd4 d6 Rb1 a6 f3 Ne7 d5',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Na5 g3 Be3 Ng1 f5 Na3 Bd4 Bd5 c5 Nb5 g5 a4 h5 f3 fxe4 Nd6+ Kf8',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Na5 g3 Be3 Ng1 f5 Na3 Bd4 Bd5 Nc4 Bc6 a6 f4 Nd6 Nb5 Nxe4 Na3 dxc6 b3',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Na5 g3 Be3 Ng1 f5 Na3 Bd4 Bd5 Nc4 Bc6 a6 Rb1 dxc6 exf5 Nxb2 g4 c5 Rxb2 h6 Rb1 Rb8',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Na5 g3 Be3 Ng1 f5 Na3 Bd4 Bd5 Nc4 Bc6 a6 Rb1 Nxb2 cxd4 Nxd1 Bb2 Ra7 Bc3 a5 Ra1 Nb2 Bxa5',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Na5 g3 Be3 Ng1 f5 Na3 Bd4 Bd5 Nc4 Bc6 a6 Rb1 Nxb2 cxd4 Nxd1 Nb5 bxc6 f3 Ne3 f4 d6 a3 Ng2+ Ke2 Rb8',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Na5 g3 Be3 Ng1 f5 Na3 Bd4 Bd5 Nc4 Bc6 a6 Rb1 Nxb2 cxd4 Nxd1 Nb5 Ne7 Ba3 Ng6 Bxb7 Nf4 Rc1 c5 Bxa8 Ne6 f3',
  'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Na5 g3 Be3 Ng1 f5 Na3 Bd4 Bd5 Nc4 Bc6 a6 Rb1 Nxb2 cxd4 Nxd1 Nb5 Ne7 Ba3 Ng6 Bb2 Nh4 Nf3 Rb8 dxe5 a5 g4 a4 Bxb7 Ra8',
];

export const DEEP_TREE = build(DEEP_LINES);

export const DEEP_LINE = DEEP_LINES[8].split(' ');
