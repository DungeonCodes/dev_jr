import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: [
      'modules/**/tests/*.test.js',
      'assessments/**/tests/*.test.js',
      'infrastructure/*.test.js',
    ],
    maxWorkers: 4,
  },
});
