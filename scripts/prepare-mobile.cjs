const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const webDir = path.join(root, 'www');
const excluded = new Set(['.git', '.github', 'android', 'ios', 'node_modules', 'www']);

fs.rmSync(webDir, { recursive: true, force: true });
fs.mkdirSync(webDir, { recursive: true });

function copy(source, destination) {
  const stat = fs.statSync(source);
  if(stat.isDirectory()) {
    fs.mkdirSync(destination, { recursive: true });
    for(const entry of fs.readdirSync(source)) {
      copy(path.join(source, entry), path.join(destination, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(source, destination);
  }
}

for(const entry of fs.readdirSync(root)) {
  if(excluded.has(entry)) continue;
  if(entry === 'package.json' || entry === 'package-lock.json') continue;
  copy(path.join(root, entry), path.join(webDir, entry));
}

console.log('Prepared mobile web assets in www/');
