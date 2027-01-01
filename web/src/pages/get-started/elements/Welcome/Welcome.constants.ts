import type { RatingLevel } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

export const CHOICES: { level: RatingLevel; label: string; piece: string }[] = [
  { level: 'new_to_chess', label: 'New to Chess', piece: 'P' },
  { level: 'under_800', label: 'Under 800', piece: 'N' },
  { level: '800_to_1500', label: '800–1500', piece: 'R' },
  { level: 'over_1500', label: '1500+', piece: 'Q' },
];
