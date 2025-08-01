import { defineConfig } from 'vite';

export default defineConfig({
  test: {
    setupFiles: ['./eslint-rules/test-setup.ts'],
  },
});
