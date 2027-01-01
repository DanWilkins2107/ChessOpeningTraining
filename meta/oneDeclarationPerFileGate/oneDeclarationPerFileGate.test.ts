import { describe, expect, it } from 'vitest';
import {
  oneDeclarationProblems,
  staleExcludes,
} from './oneDeclarationPerFileGate';

const FILE = 'web/src/shared/a/a.ts';
const HINT =
  'split it so each file declares one function or constant (constants can share a *.constants.ts file)';
const TWO_DECLARATIONS = 'const a = 1;\nconst b = 2;';

const problemsIn = (text: string, file = FILE) =>
  oneDeclarationProblems({ [file]: text }, []);

describe('oneDeclarationProblems', () => {
  const accepted = [
    '',
    'export function a() {}',
    'export function a() {\n  const b = 1;\n  function c() {}\n}',
    "import { b } from './b';\nexport const a = b;",
    "export { b } from './b';\nexport const a = 1;",
    'type B = 1;\ninterface C {}\nexport const a = 1;',
    'declare const b: number;\nexport const a = 1;',
    'const a = 1;\nexport default a;',
    'function a(b: string): void;\nfunction a(b: number): void;\nfunction a() {}',
    'export const a = 1;\na.toString();',
    'function a() { b(); }\nfunction b() { a(); }',
    'const a = () => b();\nconst b = function () { a(); };',
    'const a = () => [1].map(b);\nfunction b() { a(); }',
    'function a() { b(); }\nfunction b() { c(); }\nfunction c() { a(); }',
  ];

  it.each(accepted)('accepts %s', (text) => {
    expect(problemsIn(text)).toEqual([]);
  });

  const rejected: [string, string][] = [
    [TWO_DECLARATIONS, 'a, b'],
    ['let a;\nlet b;', 'a, b'],
    ['const LIMIT = 3;\nexport const a = () => LIMIT;', 'LIMIT, a'],
    ['function b() {}\nexport function a() { b(); }', 'b, a'],
    ['const a = 1, b = 2;', 'a, b'],
    ['const { a, b: [c] } = d;', 'a, c'],
    ['class A {}\nenum B {}', 'A, B'],
    ['const a = 1;\nexport default function () {}', 'a, default'],
    ['const a = 1;\nexport default { a };', 'a, default'],
    [
      'function a() { b(); }\nfunction b() { a(); }\nfunction c() { a(); }',
      'a, b, c',
    ],
    [
      'const LIMIT = 3;\nfunction a() { b(); }\nfunction b() { a(); }',
      'LIMIT, a, b',
    ],
    ['function a() { b(); }\nfunction b() { c.a({ a: 1 }); }', 'a, b'],
    ['function a() { b(); }\nfunction b(c: typeof a) {}', 'a, b'],
  ];

  it.each(rejected)('rejects %s', (text, names) => {
    expect(problemsIn(text)).toEqual([`${FILE}: declares ${names} — ${HINT}`]);
  });

  const exempt = [
    'web/src/shared/a/a.constants.ts',
    'web/src/shared/a/a.test.ts',
    'web/src/shared/a/a.test.tsx',
    'web/src/tests-shared/a.ts',
    'web/meta/aGate/aGate.ts',
    'web/tests/setup.ts',
    'vitest.config.ts',
    'web/vite.config.ts',
  ];

  it.each(exempt)('skips %s', (file) => {
    expect(problemsIn(TWO_DECLARATIONS, file)).toEqual([]);
  });

  it.each(['web/src/tests/a.ts', 'web/src/config.ts'])('checks %s', (file) => {
    expect(problemsIn(TWO_DECLARATIONS, file)).toEqual([
      `${file}: declares a, b — ${HINT}`,
    ]);
  });

  it('skips excluded files', () => {
    expect(
      oneDeclarationProblems({ [FILE]: TWO_DECLARATIONS }, [FILE]),
    ).toEqual([]);
  });
});

describe('staleExcludes', () => {
  const STALE = `${FILE}: no longer breaks the rule — remove it from EXCLUDED_FILES`;

  it('accepts a file that still breaks the rule', () => {
    expect(staleExcludes({ [FILE]: TWO_DECLARATIONS }, [FILE])).toEqual([]);
  });

  it('rejects a file that now follows the rule', () => {
    expect(staleExcludes({ [FILE]: 'const a = 1;' }, [FILE])).toEqual([STALE]);
  });

  it('rejects a file that no longer exists', () => {
    expect(staleExcludes({}, [FILE])).toEqual([STALE]);
  });
});
