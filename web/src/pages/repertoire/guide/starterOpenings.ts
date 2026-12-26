import type { MoveNode } from '../../../shared/MoveNode/MoveNode';
import { Side } from '../../../shared/Side/Side';

export type Opening = {
  name: string;
  side: Side;
  idea: string;
  lines: { name: string; moves: string[] }[];
};

const line = (name: string, moves: string) => ({
  name,
  moves: moves.split(' '),
});

// Prototype data: a short, hand-written starter set.
export const OPENINGS: Opening[] = [
  {
    name: 'Italian Game',
    side: Side.White,
    idea: 'Quick development, aimed at f7',
    lines: [
      line('Main line', 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3'),
      line('Two Knights', 'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O'),
    ],
  },
  {
    name: 'London System',
    side: Side.White,
    idea: 'The same solid setup against almost anything',
    lines: [
      line('Against ...d5', 'd4 d5 Bf4 Nf6 e3 c5 c3'),
      line("Against King's Indian", 'd4 Nf6 Bf4 g6 e3 Bg7 Nf3'),
    ],
  },
  {
    name: "Queen's Gambit",
    side: Side.White,
    idea: 'Offers a pawn to win the centre',
    lines: [
      line('Declined', 'd4 d5 c4 e6 Nc3 Nf6 Bg5'),
      line('Accepted', 'd4 d5 c4 dxc4 e3'),
    ],
  },
  {
    name: 'Ruy Lopez',
    side: Side.White,
    idea: 'Long-term pressure on the centre',
    lines: [
      line('Morphy Defence', 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O'),
      line('Berlin Defence', 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O'),
    ],
  },
  {
    name: 'Caro-Kann',
    side: Side.Black,
    idea: 'Solid, with an active light-squared bishop',
    lines: [
      line('Advance', 'e4 c6 d4 d5 e5 Bf5 Nf3 e6'),
      line('Exchange', 'e4 c6 d4 d5 exd5 cxd5'),
    ],
  },
  {
    name: 'Sicilian Defence',
    side: Side.Black,
    idea: 'Sharp and unbalanced from move one',
    lines: [
      line('Najdorf', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6'),
      line('Alapin', 'e4 c5 c3 Nf6 e5 Nd5'),
    ],
  },
  {
    name: 'French Defence',
    side: Side.Black,
    idea: 'A tough pawn chain, then hit back',
    lines: [
      line('Advance', 'e4 e6 d4 d5 e5 c5 c3 Nc6'),
      line('Classical', 'e4 e6 d4 d5 Nc3 Nf6'),
    ],
  },
  {
    name: "King's Indian",
    side: Side.Black,
    idea: 'Castle fast, attack later',
    lines: [
      line('Classical', 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O'),
      line('Fianchetto', 'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O'),
    ],
  },
];

export function treeOf(lines: string[][]): MoveNode[] {
  const root: MoveNode[] = [];
  for (const moves of lines) {
    let level = root;
    for (const san of moves) {
      let node = level.find((n) => n.san === san);
      if (!node) level.push((node = { san, children: [] }));
      level = node.children;
    }
  }
  return root;
}
