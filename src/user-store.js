const _ = require('lodash');

class UserStore {
  constructor() {
    this.users = {};
  }

  setProperty(userId, path, value) {
    const user = this.users[userId] || {};
    _.set(user, path, value);
    this.users[userId] = user;
    return user;
  }

  getProperty(userId, path) {
    return _.get(this.users[userId], path);
  }

  getUser(userId) {
    return this.users[userId];
  }

  deleteUser(userId) {
    delete this.users[userId];
  }
}

module.exports = UserStore;
