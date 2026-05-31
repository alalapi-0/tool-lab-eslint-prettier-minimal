import js from '@eslint/js';
import globals from 'globals';

/** ESLint 9「扁平配置」：推荐规则 + Node ESM 环境 */
export default [
  {
    ignores: ['node_modules/**'],
  },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
  },
];
