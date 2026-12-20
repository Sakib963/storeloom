import { defineConfig } from 'eslint/config';
import { prettier, typescriptRules } from '../../eslint.base.mjs';

export default defineConfig(
  typescriptRules(import.meta.dirname),
  { files: ['src/**/*.ts'], rules: { 'no-console': 'error' } },
  {
    files: ['src/**/*.module.ts'],
    // NestJS modules are often empty classes that only carry their decorator.
    rules: { '@typescript-eslint/no-extraneous-class': 'off' },
  },
  { files: ['scripts/**'], languageOptions: { globals: { process: 'readonly' } } },
  prettier,
);
