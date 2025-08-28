const style = require('style-dictionary');

module.exports = async (source, filename, { css, scss }) => style.extend({
  source: [source],
  platforms: {
    'web/css': {
      transformGroup: 'css',
      buildPath: css,
      files: [{
        destination: `${filename}.css`,
        format: 'css/variables',
        filter: 'notObject',
      }],
    },
    'web/scss': {
      transformGroup: 'scss',
      buildPath: scss,
      files: [{
        destination: `${filename}.scss`,
        format: 'scss/variables',
        filter: 'notObject',
      }, {
        destination: 'mixins.scss',
        format: 'scss/mixin',
        filter: 'isObject',
      }],
    },
  },
}).buildAllPlatforms();