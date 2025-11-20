module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],
  collectCoverageFrom: [
    'packages/**/*.js',
    '!packages/**/node_modules/**'
  ]
};


