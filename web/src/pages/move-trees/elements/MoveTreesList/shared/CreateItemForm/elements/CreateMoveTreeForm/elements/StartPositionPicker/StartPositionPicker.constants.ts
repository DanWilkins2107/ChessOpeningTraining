import type { StartOption } from '../../shared/StartOption/StartOption';

export const START_OPTIONS: { value: StartOption; label: string }[] = [
  { value: 'standard', label: 'Standard' },
  { value: 'setup', label: 'Set up a position' },
  { value: 'fen', label: 'Use a FEN' },
];
