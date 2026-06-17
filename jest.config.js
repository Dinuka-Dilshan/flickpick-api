module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/test'],
  testMatch: ['**/*.test.ts'],
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
  },
  moduleNameMapper: {
    '^@domain/(.*)$': '<rootDir>/app/types/$1',
    '^@domain$': '<rootDir>/app/types/index',
    '^@services/(.*)\\.js$': '<rootDir>/app/services/$1',
    '^@services/(.*)$': '<rootDir>/app/services/$1',
    '^@utils/(.*)\\.js$': '<rootDir>/app/utils/$1',
    '^@utils/(.*)$': '<rootDir>/app/utils/$1',
    '^@lib/(.*)$': '<rootDir>/app/lib/$1',
  },
  setupFilesAfterEnv: ['aws-cdk-lib/testhelpers/jest-autoclean'],
};
