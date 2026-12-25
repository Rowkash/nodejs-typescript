import { defineConfig } from 'oxfmt';

export default defineConfig({
  printWidth: 80,
  singleQuote: true,
  trailingComma: 'all',
  sortPackageJson: false,
  ignorePatterns: ['dist/**/*', 'node_modules/**/*'],
});
