import { defineConfig } from 'eslint/config';
import { prettier, typescriptRules } from '../../eslint.base.mjs';

export default defineConfig(typescriptRules(import.meta.dirname), prettier);
