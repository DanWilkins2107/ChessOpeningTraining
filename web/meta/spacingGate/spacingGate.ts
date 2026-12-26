import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const CSS_COMMENT = /\/\*[\s\S]*?\*\//g;
const DECLARATION =
  /(?<![\w-])((?:(?:row|column|grid|grid-row|grid-column)-)?gap|(?:scroll-)?(?:margin|padding)(?:-[a-z-]+)?|font(?:-size)?)\s*:\s*([^;{}]+)/gi;
const LENGTH = /(?<![\w.-])[+-]?(?:\d+\.?\d*|\.\d+)(?:[a-z]+|%)/gi;
const SIZE_KEYWORD =
  /(?<![\w-])(?:(?:xx?-)?small|smaller|medium|larger|(?:xx?x?-)?large)(?![\w-])/i;

const repoRoot = path.join(import.meta.dirname, '..', '..');

export function hardCodedSizesIn(css: string): string[] {
  return [...css.replace(CSS_COMMENT, '').matchAll(DECLARATION)]
    .filter(([, property, value]) => hasHardCodedSize(property, value))
    .map(([, property, value]) => `${property}: ${value.trim()}`);
}

export function straySizes(): string[] {
  return stylesheets().flatMap((file) =>
    problemsIn(file, readFileSync(path.join(repoRoot, file), 'utf8')),
  );
}

export function problemsIn(file: string, css: string): string[] {
  return hardCodedSizesIn(css).map(
    (declaration) =>
      `${file}: ${declaration} (use a --gap-* or --text-* variable from theme.css)`,
  );
}

function hasHardCodedSize(property: string, value: string): boolean {
  const lengths = value.match(LENGTH) ?? [];
  if (lengths.some((length) => parseFloat(length) !== 0)) return true;
  return property.startsWith('font') && SIZE_KEYWORD.test(value);
}

function stylesheets(): string[] {
  return execFileSync('git', ['ls-files', '-z', 'src'], { cwd: repoRoot })
    .toString('utf8')
    .split('\0')
    .filter((file) => file.endsWith('.css'));
}
