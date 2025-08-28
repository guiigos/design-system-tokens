const path = require('path');
const fs = require('fs');

const FOLDER_GLOBALS = path.resolve('tokens', 'globals');
const FOLDER_MOTIONS = path.resolve('tokens', 'motions');
const FOLDER_BRANDS = path.resolve('tokens', 'brands');

module.exports = () => {
  const brands = [];

  brands.push({
    source: path.resolve(FOLDER_GLOBALS, '**', '*.json'),
    dest: '',
    filename: 'globals',
    brand: '',
    theme: '',
    mode: '',
  });

  brands.push({
    source: path.resolve(FOLDER_MOTIONS, '**', '*.json'),
    dest: '',
    filename: 'motions',
    brand: '',
    theme: '',
    mode: '',
  });

  fs.readdirSync(FOLDER_BRANDS).map(brand => {
    fs.readdirSync(path.resolve(FOLDER_BRANDS, brand)).map(theme => {
      fs.readdirSync(path.resolve(FOLDER_BRANDS, brand, theme)).map(mode => {
        brands.push({
          source: path.resolve(FOLDER_BRANDS, brand, theme, mode, '**', '*.json'),
          dest: path.join(brand, theme),
          filename: mode,
          brand: brand,
          theme: theme,
          mode: mode,
        });
      });
    });
  });

  return brands;
};