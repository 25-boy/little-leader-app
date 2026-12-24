import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'www');
const files = [
  'index.html',
  'styles.css',
  'spot-diff.js',
  'data.js',
  'app.js',
  'privacy.html',
  'support.html',
  'manifest.webmanifest',
  'sw.js'
];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const f of files) {
  const src = path.join(root, f);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(out, f));
  }
}

fs.cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });
console.log('Prepared www/ with', files.length, 'root files and assets/');
