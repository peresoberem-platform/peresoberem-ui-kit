import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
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
      const cssPath = `${dir}/index.css`;
      const css = readFileSync(cssPath, 'utf8');
      if (css.startsWith(tokens)) return;
      writeFileSync(cssPath, `${tokens}\n${css}`);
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
  // В библиотеку public/ копировать не надо: оттуда в dist приезжал vite.svg,
  // нужный только dev-приложению и Storybook.
  publicDir: false,
  plugins: [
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
      exclude: ['src/**/*.stories.*', 'src/components/Deprecated/eventCardData.ts', 'src/App.*', 'src/main.tsx'],
      tsconfigPath: './tsconfig.lib.json',
      entryRoot: 'src',
    }),
    bundleTokenStylesheet(),
    copyThemeStylesheet(),
  ],
  build: {
    lib: {
      entry: {
        index: `${import.meta.dirname}/src/index.ts`,
        ...iconEntries,
      },
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'cjs' ? 'cjs' : 'js'}`,
      cssFileName: 'index',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
    cssCodeSplit: false,
    outDir: 'dist',
  },
});
