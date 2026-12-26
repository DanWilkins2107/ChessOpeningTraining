import type { TurnstileProps } from '@marsidev/react-turnstile';

/** Cloudflare's public test key: the check always passes, so it stops no one.
    https://developers.cloudflare.com/turnstile/troubleshooting/testing/ */
export const CAPTCHA_SITE_KEY = '1x00000000000000000000AA';

export const CAPTCHA_OPTIONS = {
  size: 'flexible',
  theme: 'light',
  // Captcha handles both itself, so the form never holds a dead token.
  retry: 'never',
  refreshExpired: 'never',
  // The forms send the token themselves.
  responseField: false,
} satisfies TurnstileProps['options'];
