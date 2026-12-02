import config from '@book000/eslint-config'

export default [
  ...config,
  // vitest.config.mts is outside tsconfig.json's include (rootDir is ./src), so typed linting cannot parse it
  { ignores: ['vitest.config.mts'] },
]
