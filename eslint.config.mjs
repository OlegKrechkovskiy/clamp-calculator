import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import importPlugin from 'eslint-plugin-import';

export default [
  js.configs.recommended,
  { ignores: ['node_modules/**', '.next/**', 'out/**', 'dist/**', 'coverage/**'] },
  {
    files: ['**/*.{js,jsx,mjs}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        process: 'readonly',
      },
      parserOptions: {
        ecmaVersion: 2022,
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      react: { version: '19.0.0' },
      'import/resolver': {
        node: {
          extensions: ['.js', '.jsx', '.json'],
        },
      },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
      import: importPlugin,
    },
    rules: {
      ...(react.configs.flat?.recommended?.rules ?? {}),
      ...(reactHooks.configs.flat?.recommended?.rules ?? {}),
      ...(jsxA11y.configs.flat?.recommended?.rules ?? {}),
      ...(importPlugin.configs.flat?.recommended?.rules ?? {}),
      // Project-specific relaxations
      'react/prop-types': 'warn',
      'react/react-in-jsx-scope': 'off',
      'react/no-unknown-property': ['warn', { ignore: ['scroll-lock'] }],
      'import/extensions': 'off',
      'import/no-unresolved': ['error', { ignore: ['^@/', '^next-intl', '^i18next', '^react-i18next', '^vitest', '^vite'] }],
    },
  },
];
