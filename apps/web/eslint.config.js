import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    languageOptions: { globals: globals.browser },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      // FSD: other slices are reached only through their public index.ts
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['@/*/*/*'], message: 'Import a slice through its public API (index.ts).' }] },
      ],
    },
  },
);
