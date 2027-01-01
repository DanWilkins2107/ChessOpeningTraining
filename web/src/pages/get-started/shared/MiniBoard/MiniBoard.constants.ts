import { FILES } from '../../../../shared/files/files.constants';

const RANKS = [8, 7, 6, 5, 4, 3, 2, 1];

export const SQUARES = RANKS.flatMap((rank) =>
  FILES.map((file, fileIndex) => ({
    name: `${file}${rank}`,
    dark: (fileIndex + rank) % 2 === 1,
  })),
);
