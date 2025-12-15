const fs = require('fs');
const path = require('path');

const rootReadme = path.resolve(__dirname, '../README.md');
const distReadme = path.resolve(__dirname, '../dist/ngx-builder-dnd/README.md');

if (!fs.existsSync(rootReadme)) {
  console.error('README.md not found in project root');
  process.exit(1);
}

fs.copyFileSync(rootReadme, distReadme);
console.log('README.md copied to dist/ngx-builder-dnd');
