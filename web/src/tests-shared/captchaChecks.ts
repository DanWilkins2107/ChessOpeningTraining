import { vi } from 'vitest';
import * as captchaToken from '../shared/Captcha/elements/requestCaptchaToken/requestCaptchaToken';
import { neverSettles } from './neverSettles';

// mock-reason: the stand-in passes at once with the same token every time, so
// it can't be held open or made to give a different token on demand.
const spyOnRequest = () => vi.spyOn(captchaToken, 'requestCaptchaToken');

export const holdCaptcha = () =>
  spyOnRequest().mockImplementation(neverSettles);

export const passCaptchaWith = (...tokens: string[]) =>
  tokens.reduce(
    (request, token) => request.mockResolvedValueOnce(token),
    spyOnRequest(),
  );
