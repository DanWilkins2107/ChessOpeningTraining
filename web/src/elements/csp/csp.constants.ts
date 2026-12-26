import type { IndexHtmlTransform } from 'vite';

export const CSP_PLUGIN_NAME = 'csp';

export const CSP_COMMAND = 'build';

const CSP_POLICY = [
  "default-src 'self'",
  // Cloudflare Turnstile, the captcha on the auth forms.
  "script-src 'self' https://challenges.cloudflare.com",
  'frame-src https://challenges.cloudflare.com',
  // Stockfish. web/public/_headers lets it, and nothing else, run WebAssembly.
  "worker-src 'self'",
  "style-src 'self' https://fonts.googleapis.com",
  'font-src https://fonts.gstatic.com',
  'connect-src %VITE_SUPABASE_URL% https://explorer.lichess.org',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

export const CSP_TRANSFORM_INDEX_HTML = {
  // Pre, so Vite's env replacement runs after it and fills in
  // %VITE_SUPABASE_URL%.
  order: 'pre',
  handler: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP_POLICY },
    },
  ],
} satisfies IndexHtmlTransform;
