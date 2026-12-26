import type { MoveNode } from '../../../shared/MoveNode/MoveNode';
import { Side } from '../../../shared/Side/Side';

// Placeholders until the real ready-made move trees are written.
export type StarterTree = {
  id: string;
  name: string;
  kind: 'opening' | 'endgame';
  side: Side;
  startFen?: string;
  blurb: string;
  /** The line learnt first, then the one that branches off it. */
  lines: string[][];
  /** Why each of their own moves is played, by the moves up to it. */
  notes: Record<string, string>;
};

const line = (moves: string) => moves.split(' ');

export const TREES: StarterTree[] = [
  {
    id: 'italian',
    name: 'Italian Game',
    kind: 'opening',
    side: Side.White,
    blurb: 'Quick, natural moves that aim straight at the king.',
    lines: [
      line('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3'),
      line('e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O'),
    ],
    notes: {
      e4: 'Take space in the centre, and let your bishop out.',
      'e4 e5 Nf3': 'Bring a knight out and attack the pawn on e5.',
      'e4 e5 Nf3 Nc6 Bc4': 'Point your bishop at f7, next to their king.',
      'e4 e5 Nf3 Nc6 Bc4 Bc5 c3': 'Get ready to push d4 and take the centre.',
      'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3': 'Protect e4. You can castle next.',
      'e4 e5 Nf3 Nc6 Bc4 Nf6 d3': 'They attacked e4, so protect it.',
      'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O': 'Tuck your king away safely.',
    },
  },
  {
    id: 'london',
    name: 'London System',
    kind: 'opening',
    side: Side.White,
    blurb: 'The same solid setup against almost anything.',
    lines: [line('d4 d5 Bf4 Nf6 e3 c5 c3'), line('d4 d5 Bf4 c5 e3 Nc6 c3')],
    notes: {
      d4: 'Take space in the centre.',
      'd4 d5 Bf4': 'Bring this bishop out before your pawns shut it in.',
    },
  },
  {
    id: 'caro-kann',
    name: 'Caro-Kann Defence',
    kind: 'opening',
    side: Side.Black,
    blurb: 'A sturdy answer to 1. e4 that is hard to break down.',
    lines: [
      line('e4 c6 d4 d5 e5 Bf5 Nf3 e6'),
      line('e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6'),
    ],
    notes: {
      'e4 c6': 'Get ready to challenge the centre with d5.',
      'e4 c6 d4 d5': 'Challenge the pawn on e4 straight away.',
      'e4 c6 d4 d5 e5 Bf5': 'Bring your bishop out before you play e6.',
    },
  },
  {
    id: 'queens-gambit',
    name: "Queen's Gambit",
    kind: 'opening',
    side: Side.White,
    blurb: 'Offer a pawn to win the centre.',
    lines: [
      line('d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3'),
      line('d4 d5 c4 dxc4 e3 Nf6 Bxc4'),
    ],
    notes: {
      d4: 'Take space in the centre.',
      'd4 d5 c4': 'Offer a pawn to pull theirs away from the centre.',
    },
  },
  {
    id: 'najdorf',
    name: 'Sicilian Najdorf',
    kind: 'opening',
    side: Side.Black,
    blurb: 'Sharp and flexible: play for a win with Black.',
    lines: [
      line('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5'),
      line('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6'),
    ],
    notes: { 'e4 c5': 'Fight for the centre from the side.' },
  },
  {
    id: 'king-and-pawn',
    name: 'King and pawn',
    kind: 'endgame',
    side: Side.White,
    startFen: '8/4k3/8/8/4K3/4P3/8/8 w - - 0 1',
    blurb: 'Lead with your king and turn one extra pawn into a win.',
    lines: [line('Ke5 Kd7 Kf6 Ke8 Ke6'), line('Ke5 Kf7 Kd6 Ke8 Ke6')],
    notes: {
      Ke5: 'Face their king, so it has to give way.',
      'Ke5 Kd7 Kf6': 'Step forward on the side they left.',
      'Ke5 Kf7 Kd6': 'Step forward on the side they left.',
    },
  },
  {
    id: 'lucena',
    name: 'Rook endgame: the bridge',
    kind: 'endgame',
    side: Side.White,
    startFen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
    blurb: 'Get your pawn home when their rook keeps checking.',
    lines: [line('Rd1+ Ke7 Rd4 Ra1 Kc7'), line('Rd1+ Ke8 Rd4 Ra1 Kc7')],
    notes: {
      'Rd1+': 'Push their king away from your pawn.',
      'Rd1+ Ke7 Rd4': 'Put your rook here to block checks later.',
    },
  },
];

export const LEVELS = [
  {
    id: 'under-800',
    name: 'Under 800',
    detail: 'New, or finding your feet',
    trees: ['italian', 'london', 'king-and-pawn'],
  },
  {
    id: '800-1200',
    name: '800 to 1200',
    detail: 'You know the basics',
    trees: ['italian', 'london', 'caro-kann', 'king-and-pawn'],
  },
  {
    id: '1200-1700',
    name: '1200 to 1700',
    detail: 'You play regularly',
    trees: ['queens-gambit', 'caro-kann', 'italian', 'king-and-pawn', 'lucena'],
  },
  {
    id: '1700-plus',
    name: '1700 or more',
    detail: 'You take it seriously',
    trees: ['najdorf', 'queens-gambit', 'caro-kann', 'lucena'],
  },
];

/** The moves as a tree, with the first line as the main one. */
export function treeOf(lines: string[][]): MoveNode[] {
  const roots: MoveNode[] = [];
  for (const moves of lines) {
    let nodes = roots;
    for (const san of moves) {
      let node = nodes.find((each) => each.san === san);
      if (!node) nodes.push((node = { san, children: [] }));
      nodes = node.children;
    }
  }
  return roots;
}

export const sideToMove = (ply: number) =>
  ply % 2 === 0 ? Side.White : Side.Black;
