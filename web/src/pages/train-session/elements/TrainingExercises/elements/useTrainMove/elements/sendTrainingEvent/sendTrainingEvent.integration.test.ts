import { afterEach, expect, it, vi } from 'vitest';
import { Side } from '../../../../../../../../shared/Side/Side';
import { START_KEY } from '../../../../../../../../tests-shared/startPosition';
import type { TrainingEvent } from '../../shared/trainingEvent/trainingEvent';
import { sendTrainingEvent } from './sendTrainingEvent';

const event: TrainingEvent = {
  moveTreeId: 'tree',
  side: Side.White,
  path: ['e4'],
  correct: true,
  position: START_KEY,
  san: 'e4',
  day: '2026-12-23',
};

afterEach(() => {
  vi.restoreAllMocks();
});

const replyWith = (reply: () => Promise<Response>) =>
  // mock-reason: the test stack runs without the edge runtime, so train-moves can't be called for real.
  vi.spyOn(window, 'fetch').mockImplementation(reply);

it('posts the event to train-moves', async () => {
  // Given train-moves records it
  const fetchSpy = replyWith(() =>
    Promise.resolve(new Response(null, { status: 204 })),
  );

  // When the event is sent
  const result = await sendTrainingEvent(event);

  // Then it is posted as the body, and recorded
  expect(result).toBe('recorded');
  const [input, init] = fetchSpy.mock.calls[0];
  expect(String(input)).toMatch(/\/functions\/v1\/train-moves$/);
  expect(init).toMatchObject({ method: 'POST', body: JSON.stringify(event) });
});

it('tells a move the saved trees do not hold', async () => {
  // Given train-moves replies 409
  replyWith(() =>
    Promise.resolve(
      Response.json({ error: 'Move not found' }, { status: 409 }),
    ),
  );

  // When the event is sent
  const result = await sendTrainingEvent(event);

  // Then the move is not found
  expect(result).toBe('moveNotFound');
});

it.each([
  [
    'a server error',
    () => Promise.resolve(Response.json({ error: 'Boom' }, { status: 500 })),
  ],
  ['no network', () => Promise.reject(new TypeError('Failed to fetch'))],
])('fails on %s', async (_, reply) => {
  // Given the send fails
  replyWith(reply);

  // When the event is sent
  const result = await sendTrainingEvent(event);

  // Then it failed, without throwing
  expect(result).toBe('failed');
});
