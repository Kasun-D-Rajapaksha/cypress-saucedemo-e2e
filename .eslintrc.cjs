module.exports = {
  root: true,
  env: {
    es2022: true,
    node: true,
  },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
  },
  plugins: ['cypress', '@typescript-eslint'],
  extends: ['eslint:recommended', 'plugin:cypress/recommended', 'plugin:@typescript-eslint/recommended'],
  ignorePatterns: ['node_modules/', 'cypress/reports/', 'cypress/videos/', 'cypress/screenshots/'],
  rules: {
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/no-unused-expressions': 'off',
    '@typescript-eslint/no-require-imports': 'off',
    '@typescript-eslint/triple-slash-reference': 'off',
  },
}
