const fs = require('node:fs');
const path = require('node:path');

const buildDirectory = path.dirname(require.resolve('three'));
const vendorDirectory = path.resolve(__dirname, '../vendor');
fs.mkdirSync(vendorDirectory, { recursive: true });
fs.copyFileSync(
  path.join(buildDirectory, 'three.min.js'),
  path.join(vendorDirectory, 'three.min.js')
);
fs.copyFileSync(
  path.resolve(buildDirectory, '../LICENSE'),
  path.join(vendorDirectory, 'THREE-LICENSE.txt')
);
