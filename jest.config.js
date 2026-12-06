const nextJest = require('next/jest');

const createJestConfig = nextJest({
  dir: './',
});

const customJestConfig = {
  testEnvironment: 'jsdom',
  testMatch: ['**/src/**/*.test.js'],
};

module.exports = createJestConfig(customJestConfig);
