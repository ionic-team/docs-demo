const { createJestStencilPreset } = require('jest-stencil-runner');

module.exports = createJestStencilPreset({
  rootDir: __dirname,
  // The Playwright tests in e2e/ also end in .spec.ts, so only look for unit tests in src/.
  roots: ['<rootDir>/src'],
  // Add any additional Jest configuration here
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/**/*.d.ts'],
  testMatch: ['**/__tests__/**/*.(ts|tsx|js)', '**/*.(test|spec).(ts|tsx|js)'],
});
