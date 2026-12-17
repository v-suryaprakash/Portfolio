const fs = require('node:fs');
const path = require('node:path');

const source = path.resolve(__dirname, '../portfolio.html');
const destination = path.resolve(__dirname, '../index.html');

fs.copyFileSync(source, destination);
