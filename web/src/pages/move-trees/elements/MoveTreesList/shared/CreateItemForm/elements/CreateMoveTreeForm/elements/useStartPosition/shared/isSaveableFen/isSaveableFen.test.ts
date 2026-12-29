import { expect, it } from 'vitest';
import { START_FEN } from '../../../../../../../../../../../../tests-shared/startPosition';
import { isSaveableFen } from './isSaveableFen';

it.each([
  ['a FEN', START_FEN, true],
  ['a FEN with spaces around it', ` ${START_FEN}\n`, true],
  ['4-digit counters', START_FEN.replace('0 1', '1000  1000'), true],
  ['a long halfmove clock', START_FEN.replace('0 1', '10000 1'), false],
  ['a long move number', START_FEN.replace('0 1', '0 10000'), false],
  ['a missing row', START_FEN.replace('/8', ''), false],
  ['nothing', '', false],
])('checks %s', (_, text, expected) => {
  // Given some text

  // When it is checked
  // Then only a FEN that can be saved passes
  expect(isSaveableFen(text)).toBe(expected);
});
