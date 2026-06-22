/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  testEnvironmentOptions: {
    customExportConditions: ['node', 'node-addons'],
  },
  transform: {
    '^.+\\.vue$': '@vue/vue3-jest',
    '^.+\\.(ts|tsx)$': [
      'ts-jest',
      {
        tsconfig: {
          allowJs: true,
          esModuleInterop: true,
          jsx: 'preserve',
          isolatedModules: true,
        },
      },
    ],
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.(css|less|scss|sass)$': '<rootDir>/tests/__mocks__/styleMock.cjs',
    '^@iconify-json/heroicons/icons.json$': '<rootDir>/tests/__mocks__/iconifyMock.cjs',
    '^@iconify-json/cib/icons.json$': '<rootDir>/tests/__mocks__/iconifyMock.cjs',
    '^@fontsource/.*$': '<rootDir>/tests/__mocks__/styleMock.cjs',
  },
  testMatch: ['<rootDir>/tests/**/*.test.ts'],
  collectCoverageFrom: ['src/**/*.{ts,vue}', '!src/main.ts', '!src/types/**'],
  extensionsToTreatAsEsm: ['.ts'],
}
