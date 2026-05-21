const _ = require('lodash');

function mergeConfig(base, override) {
  return _.merge({}, base, override);
}

module.exports = { mergeConfig };
