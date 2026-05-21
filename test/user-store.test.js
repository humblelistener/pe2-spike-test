const UserStore = require('../src/user-store');

describe('UserStore', () => {
  test('setProperty stores a value at a path', () => {
    const store = new UserStore();
    store.setProperty('u1', 'profile.name', 'Alice');
    expect(store.getProperty('u1', 'profile.name')).toBe('Alice');
  });

  test('getUser returns the full user object', () => {
    const store = new UserStore();
    store.setProperty('u1', 'profile.email', 'alice@example.com');
    expect(store.getUser('u1')).toEqual({ profile: { email: 'alice@example.com' } });
  });

  test('getProperty returns undefined for missing user', () => {
    const store = new UserStore();
    expect(store.getProperty('missing', 'anything')).toBeUndefined();
  });

  test('deleteUser removes the user', () => {
    const store = new UserStore();
    store.setProperty('u1', 'profile.name', 'Alice');
    store.deleteUser('u1');
    expect(store.getUser('u1')).toBeUndefined();
  });
});
