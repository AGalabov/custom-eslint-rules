import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import { noConsoleLog } from './eslint-rules/no-console-log.js';

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      'custom-rules': {
        rules: {
          'no-console-log': noConsoleLog,
        },
      },
    },
    rules: {
      'custom-rules/no-console-log': 'error',
    },
  }
);
