import { vi } from 'vitest';
import { fakeCloudflare } from '../../tests/fakeCloudflare';
import { neverSettles } from './neverSettles';

// mock-reason: the fake passes at once with the same token every time, so it
// can't be held open, failed or made to give a different token on demand.
const spyOnCheck = () => vi.spyOn(fakeCloudflare, 'check');

export const holdCaptcha = () => spyOnCheck().mockImplementation(neverSettles);

export const passCaptchaWith = (...tokens: string[]) =>
  tokens.reduce(
    (check, token) => check.mockResolvedValueOnce(token),
    spyOnCheck(),
  );
