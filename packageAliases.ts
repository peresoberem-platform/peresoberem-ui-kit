import { fileURLToPath } from 'node:url';

const src = (path: string) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

export const packageAliases = [
  {
    find: /^@peresoberem-platform\/ui-kit\/assets$/,
    replacement: src('assets/index.ts'),
  },
  {
    find: /^@peresoberem-platform\/ui-kit\/assets\/([^/]+\.(?:png|svg))$/,
    replacement: `${src('assets')}/$1`,
  },
  {
    find: /^@peresoberem-platform\/ui-kit\/icons\/(.*)$/,
    replacement: `${src('icons')}/$1`,
  },
  {
    find: /^@peresoberem-platform\/ui-kit$/,
    replacement: src('index.ts'),
  },
];
