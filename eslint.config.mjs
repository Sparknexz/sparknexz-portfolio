import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = [
  ...nextVitals,
  {
    ignores: ['src/**', 'dist/**', '.next/**'],
  },
];

export default eslintConfig;
