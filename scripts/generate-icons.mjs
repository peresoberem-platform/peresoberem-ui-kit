/**
 * Генерирует src/icons/generated.tsx из файлов в src/icons/svg/
 * Запуск: npm run icons:generate
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const svgDir = path.join(root, 'src', 'icons', 'svg');
const outFile = path.join(root, 'src', 'icons', 'generated.tsx');

function normalize(str) {
  return str.replace(/х/gi, 'x');
}

function pascal(str) {
  return normalize(str)
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase())
    .join('');
}

function stemExportName(base) {
  return pascal(base.replace(/\.svg$/i, ''));
}

function exportNameFromFile(file) {
  const base = file.replace(/\.svg$/i, '');
  if (!base.includes('=')) {
    return `Icon${stemExportName(base)}`;
  }
  const pairs = {};
  for (const segment of base.split(',')) {
    const trimmed = segment.trim();
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim();
    pairs[k] = v;
  }
  const name = pairs.Name ?? 'Icon';
  const size = pairs.Size ?? '';
  const typ = pairs.Type ?? '';
  return `Icon${pascal(name)}${pascal(size)}${pascal(typ)}`;
}

const files = fs.readdirSync(svgDir).filter((f) => f.endsWith('.svg')).sort();

const used = new Map();
const lines = [];
lines.push('/* eslint-disable react-refresh/only-export-components */');
lines.push('/** Сгенерировано: npm run icons:generate */');
lines.push("import { createIcon } from './createIcon';");
lines.push('');

files.forEach((file, i) => {
  let baseName = exportNameFromFile(file);
  let n = 1;
  while (used.has(baseName)) {
    baseName = `${exportNameFromFile(file)}_${++n}`;
  }
  used.set(baseName, file);

  const importPath = `./svg/${file}?react`;
  lines.push(`import SvgImport${i} from '${importPath.replace(/'/g, "\\'")}';`);
  lines.push(`export const ${baseName} = createIcon('${baseName}', SvgImport${i});`);
  lines.push('');
});

fs.writeFileSync(outFile, lines.join('\n') + '\n', 'utf8');
console.log(`Wrote ${files.length} icons -> ${path.relative(root, outFile)}`);
