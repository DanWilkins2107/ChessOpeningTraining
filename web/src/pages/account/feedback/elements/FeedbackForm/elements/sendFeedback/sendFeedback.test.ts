// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { sendFeedback } from './sendFeedback';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  window.history.replaceState(null, '', '/');
});

it.each([
  ['succeeds', '/account/feedback', false],
  ['fails with ?submit=error', '/account/feedback?submit=error', true],
])('%s after a short wait', async (_outcome, url, error) => {
  // Given the feedback page at this address
  window.history.replaceState(null, '', url);
  const ended = vi.fn();

  // When feedback is sent
  void sendFeedback({ category: 'new_feature', text: 'Dark mode' }).then(ended);

  // Then it is still sending just before the wait is up
  await vi.advanceTimersByTimeAsync(1199);
  expect(ended).not.toHaveBeenCalled();

  // And it ends this way once it is
  await vi.advanceTimersByTimeAsync(1);
  expect(ended).toHaveBeenCalledExactlyOnceWith({ error });
});
