import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import {
  BODIES_FOLDER,
  BUILT_FOLDER,
  HTML_FILE_NAME,
  LAYOUT_FILE,
} from './emailTemplates.constants.ts';
import { renderTemplate } from './renderTemplate.ts';

export function writeTemplates(templatesDir: string): void {
  const bodiesDir = path.join(templatesDir, BODIES_FOLDER);
  const builtDir = path.join(templatesDir, BUILT_FOLDER);
  const layout = readFileSync(path.join(templatesDir, LAYOUT_FILE), 'utf8');

  rmSync(builtDir, { recursive: true, force: true });
  mkdirSync(builtDir);
  for (const name of readdirSync(bodiesDir).filter((n) =>
    HTML_FILE_NAME.test(n),
  )) {
    const body = readFileSync(path.join(bodiesDir, name), 'utf8');
    writeFileSync(path.join(builtDir, name), renderTemplate(layout, body));
  }
}
