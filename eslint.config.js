import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import prettier from 'eslint-config-prettier';

function propsBinding([props]) {
  if (props?.type !== 'ObjectPattern') return props;
  return props.properties.find((p) => p.type === 'RestElement')?.argument;
}

function isComponent(node) {
  const name = node.id?.name ?? node.parent.id?.name;
  return /^[A-Z]/.test(name);
}

const noPropPresence = {
  create(context) {
    function checkComponent(node) {
      if (!isComponent(node)) return;
      const binding = propsBinding(node.params);
      if (binding?.type !== 'Identifier') return;

      const variable = context.sourceCode
        .getDeclaredVariables(node)
        .find((v) => v.identifiers.includes(binding));
      variable?.references.forEach(checkReference);
    }

    function checkReference({ identifier }) {
      const { parent } = identifier;
      if (parent.operator === 'in' && parent.right === identifier) {
        context.report({
          node: parent,
          message:
            'Use separate components instead of testing which props were passed.',
        });
      }
    }

    return {
      FunctionDeclaration: checkComponent,
      FunctionExpression: checkComponent,
      ArrowFunctionExpression: checkComponent,
    };
  },
};

const RESTRICTED_SYNTAX = [
  {
    selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
    message:
      'dangerouslySetInnerHTML is an XSS path to the localStorage session.',
  },
  {
    selector: 'JSXSpreadAttribute',
    message:
      'Pass props by name, not {...spread}, so each one a component gets is visible.',
  },
];

// The exceptions are names HTML sets: attributes and autocomplete values.
const DASHED_NAME =
  '/^(?!(aria|data)-|(http-equiv|current-password|new-password|one-time-code)$)[a-z0-9]+(-[a-z0-9]+)+$/';

export default tseslint.config(
  {
    ignores: [
      '**/dist',
      '.stryker-tmp',
      'supabase/database.types.ts',
      'web/public/stockfish',
    ],
  },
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
    rules: {
      'no-restricted-syntax': ['error', ...RESTRICTED_SYNTAX],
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
    files: ['**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...RESTRICTED_SYNTAX,
        {
          selector: `:matches(TSLiteralType > Literal, Property > Literal.key, TSPropertySignature > Literal.key)[value=${DASHED_NAME}]`,
          message: 'Use underscores, not dashes, in names we choose.',
        },
      ],
    },
  },
  {
    files: ['web/src/**/*.tsx'],
    plugins: { local: { rules: { 'no-prop-presence': noPropPresence } } },
    rules: { 'local/no-prop-presence': 'error' },
  },
  {
    files: ['web/src/z.ts'],
    rules: { 'no-restricted-imports': 'off' },
  },
);
