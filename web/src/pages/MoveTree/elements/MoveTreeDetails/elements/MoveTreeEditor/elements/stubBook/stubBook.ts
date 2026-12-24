import type { BookMove } from '../../shared/BookMove/BookMove';

const book = (
  ...moves: [san: string, white: number, draws: number, black: number][]
): BookMove[] =>
  moves.map(([san, white, draws, black]) => ({ san, white, draws, black }));

// TODO 411d6d83 2027-02-20: replace this placeholder with real book data
// A few opening lines, keyed by the line played so far
const STUB: Record<string, BookMove[]> = {
  '': book(
    ['e4', 2_406_170, 240_617, 2_165_553],
    ['d4', 1_734_625, 204_074, 1_462_526],
    ['Nf3', 406_002, 56_840, 349_162],
    ['c4', 280_861, 32_407, 226_850],
    ['e3', 45_224, 4_916, 48_172],
    ['g3', 30_316, 3_712, 27_842],
  ),
  e4: book(
    ['c5', 736_132, 75_116, 691_063],
    ['e5', 612_961, 60_094, 528_829],
    ['e6', 266_287, 25_604, 220_199],
    ['c6', 204_792, 24_093, 172_667],
    ['d5', 161_336, 11_951, 125_484],
    ['Nc6', 33_551, 2_440, 25_011],
  ),
  d4: book(
    ['d5', 714_679, 84_080, 602_572],
    ['Nf6', 650_107, 78_013, 572_094],
    ['e6', 104_568, 10_055, 86_470],
    ['f5', 31_805, 2_400, 25_805],
  ),
  'e4 e5': book(
    ['Nf3', 499_909, 49_011, 431_293],
    ['Bc4', 60_220, 4_818, 55_402],
    ['Nc3', 30_659, 3_066, 27_593],
    ['d4', 19_655, 1_604, 18_853],
    ['f4', 10_751, 686, 11_438],
  ),
  'e4 e5 Nf3': book(
    ['Nc6', 414_292, 40_617, 357_428],
    ['Nf6', 50_610, 7_085, 43_525],
    ['d6', 28_830, 2_097, 21_491],
  ),
};

export const stubBook = (line: string[]): BookMove[] =>
  STUB[line.join(' ')] ?? [];
