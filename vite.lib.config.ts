import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { esmExternalRequirePlugin } from 'rolldown/plugins';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import svgr from 'vite-plugin-svgr';
import dts from 'vite-plugin-dts';

function copyThemeStylesheet(): Plugin {
  return {
    name: 'copy-theme-stylesheet',
    enforce: 'post',
    writeBundle(options) {
      const dir = options.dir ?? 'dist';
      const source = readFileSync(new URL('./src/theme.css', import.meta.url), 'utf8');
      const tokens = readFileSync(new URL('./src/index.css', import.meta.url), 'utf8');
      const inlined = source.replace('@import "./index.css";', tokens);
      writeFileSync(`${dir}/theme.css`, inlined);
    },
  };
}

function bundleTokenStylesheet(): Plugin {
  const tokens = readFileSync(new URL('./src/index.css', import.meta.url), 'utf8');

  return {
    name: 'bundle-token-stylesheet',
    enforce: 'post',
    writeBundle(options) {
      const dir = options.dir ?? 'dist';
      const fonts = readFileSync(new URL('./src/fonts.css', import.meta.url), 'utf8');
      const cssPath = `${dir}/index.css`;
      const css = readFileSync(cssPath, 'utf8');

      writeFileSync(cssPath, `${fonts}\n${tokens}\n${css}`);
    },
  };
}

const iconDir = new URL('./src/icons/', import.meta.url);
const iconEntries = Object.fromEntries(
  readdirSync(iconDir)
    .filter((file) => file.endsWith('.tsx') && file !== 'createGlyph.tsx')
    .map((file) => {
      const name = file.replace(/\.tsx$/, '');
      return [`icons/${name}`, new URL(`./src/icons/${file}`, import.meta.url).pathname];
    }),
);

export default defineConfig({
  publicDir: false,
  plugins: [
    esmExternalRequirePlugin({
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    }),
    tailwindcss(),
    react(),
    svgr({
      svgrOptions: {
        replaceAttrValues: {
          '#101820': 'currentColor',
          '#000000': 'currentColor',
          '#000': 'currentColor',
        },
      },
    }),
    dts({
      include: ['src'],
      exclude: ['src/**/*.stories.*', 'src/components/Deprecated/eventCardData.ts'],
      tsconfigPath: './tsconfig.lib.json',
      entryRoot: 'src',
    }),
    {
      name: 'publish-asset-files',
      generateBundle() {
        const fonts = new URL('./src/fonts/', import.meta.url);
        for (const name of readdirSync(fonts)) {
          this.emitFile({ type: 'asset', fileName: `fonts/${name}`, source: readFileSync(new URL(name, fonts)) });
        }
        const directory = new URL('./src/assets/', import.meta.url);
        for (const file of readdirSync(directory, { withFileTypes: true })) {
          if (file.isFile() && /\.(svg|png)$/.test(file.name)) {
            this.emitFile({
              type: 'asset',
              fileName: `assets/${file.name}`,
              source: readFileSync(join(file.parentPath, file.name)),
            });
          }
        }
      },
    },
    bundleTokenStylesheet(),
    copyThemeStylesheet(),
  ],
  build: {
    lib: {
      entry: {
        index: `${import.meta.dirname}/src/index.ts`,
        'assets/index': `${import.meta.dirname}/src/assets/index.ts`,
        ...iconEntries,
      },
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'cjs' ? 'cjs' : 'js'}`,
      cssFileName: 'index',
    },
    cssCodeSplit: false,
    outDir: 'dist',
  },
});
