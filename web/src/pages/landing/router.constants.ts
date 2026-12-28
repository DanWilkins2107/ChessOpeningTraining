export type RatingLevel = { path: string; label: string; piece: string };

export const RATING_LEVELS: RatingLevel[] = [
  { path: '/new-to-chess', label: 'New to Chess', piece: 'P' },
  { path: '/under-800', label: 'Under 800', piece: 'N' },
  { path: '/800-1500', label: '800–1500', piece: 'R' },
  { path: '/1500-plus', label: '1500+', piece: 'Q' },
];
