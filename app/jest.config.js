/** @type {import('jest').Config} */
export default {
  testEnvironment: 'jsdom',
  // The repo is ESM ("type": "module") and so are its deps (@heroui/react),
  // so Jest runs in ESM mode. The "test" script sets
  // NODE_OPTIONS=--experimental-vm-modules, which Jest needs for that.
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  transform: {
    '^.+\\.(t|j)sx?$': [
      '@swc/jest',
      {
        jsc: {
          parser: { syntax: 'typescript', tsx: true },
          transform: { react: { runtime: 'automatic' } },
          target: 'es2022',
        },
      },
    ],
  },
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.ts'],
  moduleNameMapper: {
    // Mirrors the "#/*" subpath import in package.json / tsconfig.app.json.
    '^#/(.*)$': '<rootDir>/src/$1',
    '\\.(css|scss|woff2?)$': '<rootDir>/src/test/fileMock.ts',
  },
  testMatch: ['<rootDir>/src/**/*.test.{ts,tsx}'],
}
