import { expect, it } from 'vitest';
import { START_FEN } from '../../tests-shared/startPosition';
import { settledPosition } from './settledPosition';

it('is already fulfilled with the FEN', async () => {
  // Given a FEN

  // When it is made into a position
  const position = settledPosition(START_FEN);

  // Then React can read it without waiting, and awaiting it works too
  expect(position).toMatchObject({ status: 'fulfilled', value: START_FEN });
  expect(await position).toBe(START_FEN);
});
