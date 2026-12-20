// Covers the repo's own scripts and configs. Apps and packages have their own config file.
import { defineConfig, globalIgnores } from 'eslint/config';
import { prettier, sharedRules } from './eslint.base.mjs';

export default defineConfig(
  globalIgnores(['apps/', 'packages/', '.agents/', '.claude/']),
  sharedRules,
  { languageOptions: { globals: { console: 'readonly', process: 'readonly' } } },
  prettier,
);
