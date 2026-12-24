import { expect, it } from 'vitest';
import { gamesOf } from './gamesOf';

it('counts every game, however it ended', () => {
  expect(gamesOf({ san: 'e4', white: 50, draws: 7, black: 40 })).toBe(97);
});
