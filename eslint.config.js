// @ts-check
const ionic = require('@ionic/eslint-config/recommended');
const { defineConfig } = require('eslint/config');
const globals = require('globals');

module.exports = defineConfig([
  {
    ignores: [
      'www/**',
      'dist/**',
      '.stencil/**',
      'coverage/**',
      'src/components.d.ts',
      'playwright-report/**',
      'test-results/**',
      'blob-report/**',
    ],
  },
  ionic,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.jest },
    },
    rules: {
      // Stencil calls render() and the event handlers, so their return types add nothing. Ionic's own
      // Stencil components turn this off too.
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      // JSX compiles to calls to Stencil's h(), and the component template is only copied by the generator.
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^(h|_template_)$' },
      ],
    },
  },
  {
    // The Playwright tests and config run in Node.
    files: ['e2e/**/*.ts', 'playwright.config.ts'],
    languageOptions: {
      globals: globals.node,
    },
  },
]);
