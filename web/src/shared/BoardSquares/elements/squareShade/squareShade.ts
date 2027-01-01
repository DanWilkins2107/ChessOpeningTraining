import { FILES } from '../../../files/files.constants';

export const squareShade = (file: string, rank: number) =>
  (FILES.indexOf(file) + rank) % 2 === 1 ? 'dark' : 'light';
