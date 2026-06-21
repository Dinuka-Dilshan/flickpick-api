module.exports = {
  testEnvironment: 'node',
  testEnvironmentOptions: {
    localStorageFile: '/tmp/jest-localstorage',
  },
  roots: ['<rootDir>/test'],
  testMatch: ['**/*.test.ts'],
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
  },
  moduleNameMapper: {
    '^@domain/(.*)$': '<rootDir>/app/types/$1',
    '^@domain$': '<rootDir>/app/types/index',
    '^@app/(.*)\\.js$': '<rootDir>/app/$1',
    '^@app/(.*)$': '<rootDir>/app/$1',
    '^@services/(.*)\\.js$': '<rootDir>/app/services/$1',
    '^@services/(.*)$': '<rootDir>/app/services/$1',
    '^@utils/(.*)\\.js$': '<rootDir>/app/utils/$1',
    '^@utils/(.*)$': '<rootDir>/app/utils/$1',
    '^@lib/(.*)$': '<rootDir>/app/lib/$1',
  },
  setupFiles: ['<rootDir>/test/setup.ts'],
  setupFilesAfterEnv: ['<rootDir>/test/setup-after-env.ts'],
};
