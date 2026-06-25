import next from 'eslint-config-next';

/**
 * Flat ESLint config. eslint-config-next 16+ ships a native flat config, so we
 * spread it directly (no FlatCompat shim, which is incompatible with ESLint 10).
 */
const eslintConfig = [
  ...next,
  {
    ignores: ['out/**', '.next/**', 'node_modules/**', 'scripts/**'],
  },
];

export default eslintConfig;
