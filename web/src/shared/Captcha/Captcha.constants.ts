import type { TurnstileProps } from '@marsidev/react-turnstile';

export const CAPTCHA_TEST_SITE_KEY = '1x00000000000000000000AA';

export const CAPTCHA_OPTIONS = {
  size: 'flexible',
  theme: 'light',
  retry: 'never',
  refreshExpired: 'never',
  responseField: false,
} satisfies TurnstileProps['options'];
