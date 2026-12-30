import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import type { Plugin } from 'vite';

async function renderIcons() {
  // Not new URL(..., import.meta.url), which Vite rewrites to a browser URL when
  // a jsdom test loads this file.
  const theme = await readFile(
    join(import.meta.dirname, '../../theme.css'),
    'utf8',
  );
  const background = theme.split('--surface-page:')[1].split(';')[0].trim();
  const logo = join(import.meta.dirname, '../../../public/logo.svg');
  const resize = (size: number) =>
    sharp(logo, { density: 1200 }).resize(size, size).png();

  return {
    'apple-touch-icon.png': await resize(180 - 2 * 16)
      .extend({ top: 16, bottom: 16, left: 16, right: 16, background })
      .flatten({ background })
      .toBuffer(),
    'icon-192.png': await resize(192).toBuffer(),
    'icon-512.png': await resize(512).toBuffer(),
  };
}

export const appIcons = (): Plugin => ({
  name: 'app-icons',
  async configureServer(server) {
    const icons = await renderIcons();
    for (const [fileName, source] of Object.entries(icons)) {
      server.middlewares.use('/' + fileName, (_req, res) => {
        res.setHeader('Content-Type', 'image/png');
        res.end(source);
      });
    }
  },
  async generateBundle() {
    for (const [fileName, source] of Object.entries(await renderIcons())) {
      this.emitFile({ type: 'asset', fileName, source });
    }
  },
});
