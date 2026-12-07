import { expect, it } from 'vitest';
import { trainingEventSchema } from './trainingEvent';

const daysFromToday = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);

const validEvent = {
  position: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -',
  san: 'c6',
  correct: true,
  side: 'black',
  day: daysFromToday(0),
};

const accepts = (change: object) =>
  trainingEventSchema.safeParse({ ...validEvent, ...change }).success;

it.each([-1, 0, 1])('accepts a day %i from today', (days) => {
  expect(accepts({ day: daysFromToday(days) })).toBe(true);
});

it.each([
  'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6',
  '4k3/8/8/8/8/8/8/4K3 w - -',
  'r3k2r/8/8/8/8/8/8/R3K2R b Kq -',
])('accepts the position %s', (position) => {
  expect(accepts({ position })).toBe(true);
});

it.each(['O-O', 'O-O-O+', 'Nbd7', 'exd8=Q#', 'R1xa3', 'Kxe2'])(
  'accepts the move %s',
  (san) => {
    expect(accepts({ san })).toBe(true);
  },
);

it.each([
  ['a full FEN', { position: `${validEvent.position} 0 1` }],
  ['seven ranks', { position: '8/8/8/8/8/8/8 w - -' }],
  ['a bad side to move', { position: '8/8/8/8/8/8/8/8 x - -' }],
  ['empty castling', { position: '8/8/8/8/8/8/8/8 w  -' }],
  ['a bad en passant square', { position: '8/8/8/8/8/8/8/8 w - e4' }],
  ['a move that is not SAN', { san: 'Pe4' }],
  ['a promotion to a king', { san: 'e8=K' }],
  ['no right or wrong', { correct: undefined }],
  ['a side that is not white or black', { side: 'both' }],
  ['a day before yesterday', { day: daysFromToday(-2) }],
  ['a day after tomorrow', { day: daysFromToday(2) }],
])('rejects %s', (_, invalid) => {
  expect(accepts(invalid)).toBe(false);
});
