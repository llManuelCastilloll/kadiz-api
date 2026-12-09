import eslint from '@eslint/js'
import { defineConfig } from 'eslint/config'
import prettierConfig from 'eslint-config-prettier'
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import { createNodeResolver } from 'eslint-plugin-import-x'
import prettierPlugin from 'eslint-plugin-prettier'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import eslintUnicorn from 'eslint-plugin-unicorn'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig(
  prettierConfig,
  eslint.configs.recommended,
  tseslint.configs.recommended,
  eslintUnicorn.configs.recommended,
  {
    files: ['**/*.ts'],
    ignores: ['esbuild.config.cjs'],
    plugins: {
      'simple-import-sort': simpleImportSort,
      prettier: prettierPlugin,
      eslintUnicorn,
    },
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.vitest,
        ...globals.builtin,
      },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-empty-object-type': 'error',
      '@typescript-eslint/no-empty-interface': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      'prettier/prettier': 'error',
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      'unicorn/no-null': 'off',
      'unicorn/prefer-single-call': 'off',
      'unicorn/no-array-reduce': 'off',
      'no-console': 'error',
    },
    settings: {
      'import-x/resolver-next': [
        createTypeScriptImportResolver({}),
        createNodeResolver({
          preferAbsolute: true,
          tsconfig: { configFile: './tsconfig.json' },
        }),
      ],
    },
  }
)
