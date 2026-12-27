export type RatingLevel = { path: string; label: string; piece: string };

export const RATING_LEVELS: RatingLevel[] = [
  { path: '/under-800', label: 'Under 800', piece: 'P' },
  { path: '/800-1200', label: '800–1200', piece: 'N' },
  { path: '/1200-1700', label: '1200–1700', piece: 'R' },
  { path: '/1700-plus', label: '1700+', piece: 'Q' },
];
