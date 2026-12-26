export type Opening = { name: string; moves: string[]; about: string };

const opening = (name: string, moves: string, about: string): Opening => ({
  name,
  moves: moves.split(' '),
  about,
});

export const numbered = (moves: string[]) =>
  moves.map((san, i) => (i % 2 === 0 ? `${i / 2 + 1}.${san}` : san)).join(' ');

export const AS_WHITE = [
  opening(
    'Italian Game',
    'e4 e5 Nf3 Nc6 Bc4',
    'Quick development, clear plans',
  ),
  opening('Scotch Game', 'e4 e5 Nf3 Nc6 d4', 'Opens the centre early'),
  opening('Ruy Lopez', 'e4 e5 Nf3 Nc6 Bb5', 'Slow pressure, lots of theory'),
  opening('Vienna Game', 'e4 e5 Nc3', 'Sharp, with an early f4'),
  opening("Queen's Gambit", 'd4 d5 c4', 'Fights for the centre'),
  opening('London System', 'd4 d5 Bf4', 'The same setup most games'),
];

export const AGAINST_E4 = [
  opening('Caro-Kann', 'e4 c6', 'Solid, easy to learn'),
  opening('Sicilian Defence', 'e4 c5', 'Unbalanced, plays to win'),
  opening('French Defence', 'e4 e6', 'Closed centre, counterattack'),
  opening('Open Game', 'e4 e5', 'Classical and direct'),
];

export const AGAINST_D4 = [
  opening('Slav Defence', 'd4 d5 c4 c6', 'Solid, pairs with the Caro-Kann'),
  opening("King's Indian", 'd4 Nf6 c4 g6', 'Let them build, then attack'),
  opening("Queen's Gambit Declined", 'd4 d5 c4 e6', 'Classical and sturdy'),
  opening('Nimzo-Indian', 'd4 Nf6 c4 e6 Nc3 Bb4', 'Active pieces, flexible'),
];
