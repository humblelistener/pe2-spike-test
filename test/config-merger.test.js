const { mergeConfig } = require('../src/config-merger');

describe('mergeConfig', () => {
  test('deep-merges objects', () => {
    const base = { server: { port: 3000, host: 'localhost' } };
    const override = { server: { port: 4000 } };
    expect(mergeConfig(base, override)).toEqual({ server: { port: 4000, host: 'localhost' } });
  });

  test('does not mutate base', () => {
    const base = { a: 1 };
    const override = { b: 2 };
    const merged = mergeConfig(base, override);
    expect(merged).toEqual({ a: 1, b: 2 });
    expect(base).toEqual({ a: 1 });
  });
});
