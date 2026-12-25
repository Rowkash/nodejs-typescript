import { defineConfig } from 'oxlint';

export default defineConfig({
  options: {
    typeAware: true,
    // typeCheck: true,
    // maxWarnings: 10,
  },
  categories: {
    correctness: 'warn',
  },
  env: {
    node: true,
    jest: true,
  },
  ignorePatterns: ['dist', 'node_modules'],
  overrides: [
    {
      files: ['{src,apps,libs,test}/**/*.ts'],
      plugins: ['typescript'],
      rules: {
        'typescript/no-explicit-any': 'off',
        'typescript/no-floating-promises': 'error',
        'typescript/no-unsafe-argument': 'warn',
        'eslint/no-unused-vars': [
          'error',
          {
            args: 'all',
            argsIgnorePattern: '^_',
            caughtErrors: 'all',
            caughtErrorsIgnorePattern: '^_',
            destructuredArrayIgnorePattern: '^_',
            varsIgnorePattern: '^_',
            ignoreRestSiblings: true,
          },
        ],
      },
    },
  ],
});
