//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config'

import conventions from './eslint.conventions.js'

export default [
  ...tanstackConfig,
  ...conventions,
  {
    rules: {
      'import/no-cycle': 'off',
      'import/order': 'off',
      'sort-imports': 'off',
      '@typescript-eslint/array-type': 'off',
      '@typescript-eslint/require-await': 'off',
      'pnpm/json-enforce-catalog': 'off',
    },
  },
  {
    ignores: [
      'eslint.config.js',
      'eslint.conventions.js',
      'prettier.config.js',
      'src/paraglide/**',
      'src/routeTree.gen.ts',
      'worker-configuration.d.ts',
    ],
  },
]
