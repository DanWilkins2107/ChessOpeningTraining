export type Level = {
  path: string;
  label: string;
  piece: string;
  // Stand-in: the "Why should you use ___" section settles the real words.
  why: string;
};

export const LEVELS: Level[] = [
  {
    path: '/under-800',
    label: 'Under 800',
    piece: 'P',
    why: 'Get out of the opening in one piece.',
  },
  {
    path: '/800-1200',
    label: '800–1200',
    piece: 'N',
    why: 'Stop losing to the same early traps.',
  },
  {
    path: '/1200-1700',
    label: '1200–1700',
    piece: 'R',
    why: 'Remember your lines when the game starts.',
  },
  {
    path: '/1700-plus',
    label: '1700+',
    piece: 'Q',
    why: 'Keep a big set of lines sharp.',
  },
];
