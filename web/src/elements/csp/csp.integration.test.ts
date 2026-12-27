import { chromium } from 'playwright';
import type { Browser } from 'playwright';
import { build, preview } from 'vite';
import type { InlineConfig, PreviewServer } from 'vite';
import { afterAll, beforeAll, expect, it } from 'vitest';
import config from '../../../vite.config';
import { STOCKFISH_URL } from '../../pages/MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/useStockfish/elements/useAnalysis/elements/startStockfish/startStockfish.constants';

const ATTACKER = 'https://attacker.example';
const CLOUDFLARE = 'https://challenges.cloudflare.com';
const LICHESS = 'https://explorer.lichess.org';

const app: InlineConfig = {
  ...config,
  // Relative to the repo root, where tests run. The config's own root is a URL
  // pathname, which a build cannot resolve on Windows.
  root: 'web',
  configFile: false,
  logLevel: 'silent',
};

type Violation = { directive: string; blocked: string };

declare function reportViolation(violation: Violation): void;

let browser: Browser;
let server: PreviewServer;
beforeAll(async () => {
  browser = await chromium.launch();
  await build(app);
  server = await preview({ ...app, preview: { port: 0 } });
});

afterAll(async () => {
  await server.close();
  await browser.close();
});

async function openProductionBuild() {
  const page = await browser.newPage();
  const violations: Violation[] = [];
  await page.exposeFunction('reportViolation', (violation: Violation) =>
    violations.push(violation),
  );
  await page.addInitScript(() =>
    document.addEventListener('securitypolicyviolation', (event) =>
      reportViolation({
        directive: event.effectiveDirective,
        blocked: event.blockedURI,
      }),
    ),
  );
  // mock-reason: Cloudflare is a live third party, and its widget keeps the
  // network busy. The browser applies the policy before a request gets this far.
  await page.route(`${CLOUDFLARE}/**`, (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      body: 'document.body.dataset.captcha = "ran"',
    }),
  );
  await page.goto(server.resolvedUrls!.local[0], { waitUntil: 'networkidle' });
  return { page, violations };
}

async function violationsFrom(attack: (attacker: string) => unknown) {
  const { page, violations } = await openProductionBuild();
  await page.evaluate(attack, ATTACKER);
  await expect.poll(() => violations).not.toEqual([]);
  return violations;
}

it('loads the production build without a CSP violation', async () => {
  // Given the production build

  // When it loads in Chromium
  const { violations } = await openProductionBuild();

  // Then nothing breaks the policy
  expect(violations).toEqual([]);
});

it('blocks an injected inline script', async () => {
  // Given the production build loaded in Chromium

  // When a script is injected inline
  const violations = await violationsFrom(() => {
    const script = document.createElement('script');
    script.textContent = 'document.body.dataset.injected = "ran"';
    document.head.append(script);
  });

  // Then it is blocked
  expect(violations).toEqual([
    { directive: 'script-src-elem', blocked: 'inline' },
  ]);
});

it('blocks a script from another origin', async () => {
  // Given the production build loaded in Chromium

  // When a script from another origin is injected
  const violations = await violationsFrom((attacker) => {
    const script = document.createElement('script');
    script.src = attacker;
    document.head.append(script);
  });

  // Then it is blocked
  expect(violations).toEqual([
    {
      directive: 'script-src-elem',
      blocked: expect.stringContaining(ATTACKER),
    },
  ]);
});

it('lets the app reach Supabase and the opening book but blocks requests anywhere else', async () => {
  // Given the production build loaded in Chromium
  const { page, violations } = await openProductionBuild();
  // mock-reason: Lichess is a live third party. The browser applies the policy
  // before a request gets this far.
  await page.route(`${LICHESS}/**`, (route) => route.abort());

  // When it requests Supabase and Lichess, then another origin
  await page.evaluate(
    async (urls) => {
      for (const url of urls) {
        await fetch(url).catch(() => undefined);
      }
    },
    [import.meta.env.VITE_SUPABASE_URL, LICHESS, ATTACKER],
  );

  // Then only the other origin is blocked
  await expect
    .poll(() => violations)
    .toEqual([
      { directive: 'connect-src', blocked: expect.stringContaining(ATTACKER) },
    ]);
});

it('runs the captcha from Cloudflare', async () => {
  // Given the production build loaded in Chromium
  const { page, violations } = await openProductionBuild();
  await page.evaluate(() => delete document.body.dataset.captcha);

  // When a script and a frame are loaded from it
  await page.evaluate(
    (src) =>
      Promise.all(
        ['script', 'iframe'].map(
          (tag) =>
            new Promise((resolve, reject) => {
              const element = document.createElement(tag);
              element.onload = resolve;
              element.onerror = reject;
              element.setAttribute('src', src);
              document.body.append(element);
            }),
        ),
      ),
    CLOUDFLARE,
  );

  // Then both load, within the policy
  expect(await page.evaluate(() => document.body.dataset.captcha)).toBe('ran');
  expect(violations).toEqual([]);
});

it('blocks a frame from another origin', async () => {
  // Given the production build loaded in Chromium

  // When a frame from another origin is injected
  const violations = await violationsFrom((attacker) => {
    const frame = document.createElement('iframe');
    frame.src = attacker;
    document.body.append(frame);
  });

  // Then it is blocked
  expect(violations).toEqual([
    { directive: 'frame-src', blocked: expect.stringContaining(ATTACKER) },
  ]);
});

it('runs Stockfish', async () => {
  // Given the production build loaded in Chromium
  const { page, violations } = await openProductionBuild();

  // When the engine is asked for the best move, with mate in one on the board
  const reply = await page.evaluate(
    (url) =>
      new Promise<string>((resolve, reject) => {
        const worker = new Worker(url);
        worker.onerror = (event) => reject(new Error(event.message));
        worker.onmessage = ({ data }: MessageEvent<string>) => {
          if (data.startsWith('bestmove')) resolve(data);
        };
        worker.postMessage('position fen 6k1/5ppp/8/8/8/8/8/K3R3 w - - 0 1');
        worker.postMessage('go depth 5');
      }),
    STOCKFISH_URL,
  );

  // Then it finds it, within the policy
  expect(reply).toMatch(/^bestmove e1e8/);
  expect(violations).toEqual([]);
});

it('blocks a worker made from injected code', async () => {
  // Given the production build loaded in Chromium

  // When a worker is started from a blob
  const violations = await violationsFrom(() => {
    new Worker(URL.createObjectURL(new Blob([''])));
  });

  // Then it is blocked
  expect(violations).toEqual([{ directive: 'worker-src', blocked: 'blob' }]);
});

it('blocks an injected <object>', async () => {
  // Given the production build loaded in Chromium

  // When an <object> is injected
  const violations = await violationsFrom((attacker) => {
    const object = document.createElement('object');
    object.data = attacker;
    document.body.append(object);
  });

  // Then it is blocked
  expect(violations).toEqual([
    { directive: 'object-src', blocked: expect.stringContaining(ATTACKER) },
  ]);
});

it('blocks a <base> that points relative URLs at another origin', async () => {
  // Given the production build loaded in Chromium

  // When a <base> for another origin is injected
  const violations = await violationsFrom((attacker) => {
    const base = document.createElement('base');
    base.href = attacker;
    document.head.append(base);
  });

  // Then it is blocked
  expect(violations).toEqual([
    { directive: 'base-uri', blocked: expect.stringContaining(ATTACKER) },
  ]);
});

it('blocks a form posting to another origin', async () => {
  // Given the production build loaded in Chromium

  // When a form for another origin is submitted
  const violations = await violationsFrom((attacker) => {
    const form = document.createElement('form');
    form.action = attacker;
    document.body.append(form);
    form.submit();
  });

  // Then it is blocked
  expect(violations).toEqual([
    { directive: 'form-action', blocked: expect.stringContaining(ATTACKER) },
  ]);
});
