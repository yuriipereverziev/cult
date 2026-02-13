const { src, dest } = require('gulp');
const { paths } = require('./settings');

function localization() {
  return src(`${paths.src.localization}/*.json`)
    .pipe(dest(paths.build.localization));
}

module.exports = localization;