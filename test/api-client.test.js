const ApiClient = require('../src/api-client');

describe('ApiClient', () => {
  test('constructs with a baseUrl', () => {
    const client = new ApiClient('https://example.com');
    expect(client.baseUrl).toBe('https://example.com');
  });
});
