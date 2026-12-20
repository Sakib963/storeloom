import next from '@next/eslint-plugin-next';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig } from 'eslint/config';
import { prettier, typescriptRules } from '../../eslint.base.mjs';

export default defineConfig(
  typescriptRules(import.meta.dirname),
  next.configs['core-web-vitals'],
  reactHooks.configs.flat.recommended,
  prettier,
);
