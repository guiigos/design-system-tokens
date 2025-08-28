const path = require('path');
const fs = require('fs');
const brand = require('./utils/brand');
const build = require('./utils/build');
const { registerFilter, registerFormat } = require('./config');

registerFilter();
registerFormat();

fs.rmSync('dist', { recursive: true, force: true });

brand().map(async (current) => {
  const css = path.join('dist', 'css', current.dest, path.sep);
  const scss = path.join('dist', 'scss', current.dest, path.sep);
  await build(current.source, current.filename, { css, scss });
});