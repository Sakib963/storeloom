// Shared lint rules. Each app and package builds its own eslint.config.mjs from these.
import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export const sharedRules = defineConfig(
  globalIgnores(['.next/', 'dist/', 'coverage/', 'next-env.d.ts']),
  { linterOptions: { reportUnusedDisableDirectives: 'error' } },
  js.configs.recommended,
  {
    rules: {
      eqeqeq: 'error',
      // D-036: going over needs a lint exception with a reason.
      'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
    },
  },
);

/**
 * Rules for TypeScript packages. They read type information, which is what catches a forgotten
 * `await`.
 * @param {string} rootDir the package folder, normally `import.meta.dirname`
 */
export function typescriptRules(rootDir) {
  return defineConfig(sharedRules, {
    files: ['**/*.{ts,tsx,mts}'],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: rootDir } },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  });
}

// Must come last in every config: it turns off the rules Prettier already handles.
export { prettier };
