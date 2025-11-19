/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node', 
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'], 
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],


  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1', 
  },

  moduleDirectories: ['node_modules', '<rootDir>'], 
};


{/** @type {import('ts-jest').JestConfigWithTsJest}
  module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'jest-environment-jsdom', // use the package you just installed
    transform: {
      '^.+\\.(ts|tsx)$': 'ts-jest',
    },
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  };
*/}

