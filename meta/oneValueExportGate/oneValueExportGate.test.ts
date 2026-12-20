import { describe, expect, it } from 'vitest';
import { oneValueExportProblems } from './oneValueExportGate';

const FILE = 'supabase/functions/train-moves/trainMoves.ts';
const HINT = 'split it so each file exports one value (type exports are fine)';

describe('oneValueExportProblems', () => {
  const accepted = [
    'export function a() {}',
    'export const a = 1;',
    'export default function () {}',
    'export default 1;',
    'export = a;',
    "export * from './other';",
    "export { a } from './other';",
    'const a = 1;\nexport { a };',
    'export function a() {}\nexport type B = 1;',
    'export function a() {}\nexport interface B {}',
    'export function a() {}\nexport declare const b: number;',
    'export function a() {}\ntype B = 1;\nexport { B };',
    'export function a() {}\ninterface B {}\nexport { B as C };',
    'export function a() {}\nexport type { B } from "./other";',
    'export function a() {}\nexport { type B } from "./other";',
    'function helper() {}\nconst other = 1;\nhelper();',
  ];

  it.each(accepted)('accepts %s', (text) => {
    expect(oneValueExportProblems(FILE, text)).toEqual([]);
  });

  const rejected: [string, string][] = [
    ['export function a() {}\nexport function b() {}', 'a, b'],
    ['export const a = 1, b = 2;', 'a, b'],
    ['export const { a, b } = c;', 'a, b'],
    ['export const [a, , { b: c }] = d;', 'a, c'],
    ['export class A {}\nexport enum B {}', 'A, B'],
    ['export function a() {}\nexport default 1;', 'a, default'],
    ['export function a() {}\nexport = b;', 'a, default'],
    ["export * from './x';\nexport * as y from './y';", '*, y'],
    ["export { a, b } from './other';", 'a, b'],
    ['const a = 1;\nconst b = 2;\nexport { a, b as c };', 'a, c'],
    ["type a = 1;\nexport { a } from './other';\nexport const b = 1;", 'a, b'],
  ];

  it.each(rejected)('rejects %s', (text, names) => {
    expect(oneValueExportProblems(FILE, text)).toEqual([
      ` exports ${names} — ${HINT}`,
    ]);
  });

  const exempt = [
    'web/src/shared/useUser/useUser.constants.ts',
    'web/src/tests-shared/renderRoute.tsx',
    'supabase/emailTemplates/tests-shared/layout.ts',
    'meta/shared/repoPaths/repoPaths.ts',
    'web/meta/componentPerFileGate/componentPerFileGate.ts',
    'supabase/meta/migrationNumberGate/migrationNumberGate.ts',
  ];

  it.each(exempt)('skips %s', (file) => {
    expect(
      oneValueExportProblems(file, 'export const a = 1;\nexport const b = 2;'),
    ).toEqual([]);
  });

  it('checks files that only look like exempt ones', () => {
    expect(
      oneValueExportProblems(
        'web/src/metadata/constants.ts',
        'export const a = 1;\nexport const b = 2;',
      ),
    ).toEqual([` exports a, b — ${HINT}`]);
  });
});
