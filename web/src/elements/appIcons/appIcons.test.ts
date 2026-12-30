import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { build, createServer } from 'vite';
import type { InlineConfig } from 'vite';
import { expect, it } from 'vitest';
import { appIcons } from './appIcons';

const PAGE_BACKGROUND = [0xf7, 0xf9, 0xfc];
const TRANSPARENT = [0, 0, 0, 0];

const iconsOnly: InlineConfig = {
  root: import.meta.dirname,
  configFile: false,
  logLevel: 'silent',
  plugins: [appIcons()],
};

async function sizeAndCorner(icon: Buffer | ArrayBuffer) {
  const { data, info } = await sharp(icon)
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { size: info.width, corner: [...data.subarray(0, info.channels)] };
}

it('serves the icons in development', async () => {
  // Given a dev server
  const server = await createServer({ ...iconsOnly, server: { port: 0 } });
  await server.listen();

  // When the Apple touch icon is requested
  const response = await fetch(
    new URL('apple-touch-icon.png', server.resolvedUrls!.local[0]),
  );
  const icon = await response.arrayBuffer();
  await server.close();

  // Then it is a PNG on the page background
  expect(response.headers.get('Content-Type')).toBe('image/png');
  expect(await sizeAndCorner(icon)).toEqual({
    size: 180,
    corner: PAGE_BACKGROUND,
  });
});

it('adds the icons to the production build', async () => {
  // Given an empty output folder
  const outDir = await mkdtemp(join(tmpdir(), 'app-icons-'));

  // When a build runs into it
  await build({
    ...iconsOnly,
    build: {
      outDir,
      rollupOptions: { input: join(import.meta.dirname, '../../theme.css') },
    },
  });
  const icon = (fileName: string) => readFile(join(outDir, fileName));
  const [apple, small, large] = await Promise.all([
    icon('apple-touch-icon.png').then(sizeAndCorner),
    icon('icon-192.png').then(sizeAndCorner),
    icon('icon-512.png').then(sizeAndCorner),
  ]);
  await rm(outDir, { recursive: true });

  // Then only the Apple touch icon has the page background
  expect(apple).toEqual({ size: 180, corner: PAGE_BACKGROUND });
  expect(small).toEqual({ size: 192, corner: TRANSPARENT });
  expect(large).toEqual({ size: 512, corner: TRANSPARENT });
});
