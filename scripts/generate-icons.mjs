import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const svgDir = path.join(root, 'src', 'icons', 'svg');
const outDir = path.join(root, 'src', 'icons');

function pascal(stem) {
  return stem
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

const files = fs.readdirSync(svgDir).filter((file) => file.endsWith('.svg')).sort();

for (const file of files) {
  const stem = file.replace(/\.svg$/i, '');
  const mod = pascal(stem);
  const component = `${mod}Icon`;
  const contents = `import { createGlyph } from './createGlyph';
import Svg from './svg/${file}?react';

const ${component} = createGlyph('${component}', Svg);
export default ${component};
`;
  fs.writeFileSync(path.join(outDir, `${mod}.tsx`), contents);
}

console.log(`Wrote ${files.length} icon components`);
