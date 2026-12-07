import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import prettier from 'eslint-config-prettier';

const TYPE_DECLARATIONS = ['TSTypeAliasDeclaration', 'TSInterfaceDeclaration'];

const isTypeDeclaration = (declaration) =>
  declaration.declare || TYPE_DECLARATIONS.includes(declaration.type);

const declarationCount = (declaration) =>
  isTypeDeclaration(declaration) ? 0 : (declaration.declarations?.length ?? 1);

// Without `export type`, a local name may still be a type alias or interface.
function isValueSpecifier(specifier, node, scope) {
  if (specifier.exportKind === 'type') return false;
  if (node.source) return true;
  return scope.set.get(specifier.local.name)?.isValueVariable !== false;
}

const COUNTERS = {
  ExportAllDeclaration: () => 1,
  ExportDefaultDeclaration: (node) => declarationCount(node.declaration),
  ExportNamedDeclaration: (node, scope) =>
    node.declaration
      ? declarationCount(node.declaration)
      : node.specifiers.filter((specifier) =>
          isValueSpecifier(specifier, node, scope),
        ).length,
};

// Counts a statement's value exports; type-only exports don't count.
function valueExportCount(node, scope) {
  const counter = COUNTERS[node.type];
  return !counter || node.exportKind === 'type' ? 0 : counter(node, scope);
}

const oneValueExport = {
  meta: {
    type: 'suggestion',
    messages: {
      tooMany:
        'File has {{count}} value exports; split it so each file exports one value (type exports are fine).',
    },
    schema: [],
  },
  create(context) {
    return {
      Program(program) {
        const scope = context.sourceCode.getScope(program);
        const moduleScope =
          scope.childScopes.find((child) => child.type === 'module') ?? scope;
        const exports = program.body.filter(
          (statement) => valueExportCount(statement, moduleScope) > 0,
        );
        const count = exports.reduce(
          (sum, statement) => sum + valueExportCount(statement, moduleScope),
          0,
        );
        if (count > 1) {
          context.report({
            node: exports.at(-1),
            messageId: 'tooMany',
            data: { count },
          });
        }
      },
    };
  },
};

export default tseslint.config(
  { ignores: ['**/dist', '.stryker-tmp'] },
  {
    files: ['**/*.{js,ts,tsx}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      reactHooks.configs.flat['recommended-latest'],
      reactRefresh.configs.vite,
      prettier,
    ],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: { local: { rules: { 'one-value-export': oneValueExport } } },
    rules: {
      'local/one-value-export': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
          message:
            'dangerouslySetInnerHTML is an XSS path to the localStorage session.',
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          name: 'zod',
          message:
            "Import z from web/src/z.ts, which stops zod's new Function probe that the CSP blocks.",
        },
      ],
    },
  },
  {
    // Constants files group related values; test helpers and meta gates export several functions by design.
    files: [
      '**/*.constants.ts',
      '**/tests-shared/**',
      'meta/**',
      'web/meta/**',
      'supabase/meta/**',
    ],
    rules: { 'local/one-value-export': 'off' },
  },
  {
    files: ['web/src/z.ts'],
    rules: { 'no-restricted-imports': 'off' },
  },
);
