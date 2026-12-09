import { readFileSync, writeFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import dts from 'vite-plugin-dts';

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

export default defineConfig({
  // В библиотеку public/ копировать не надо: оттуда в dist приезжал vite.svg,
  // нужный только dev-приложению и Storybook.
  publicDir: false,
  plugins: [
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
      exclude: ['src/stories', 'src/**/*.stories.*', 'src/App.*', 'src/main.tsx'],
      tsconfigPath: './tsconfig.lib.json',
    }),
    bundleTokenStylesheet(),
  ],
  build: {
    lib: {
      entry: `${import.meta.dirname}/src/index.ts`,
      formats: ['es', 'cjs'],
      fileName: 'index',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
    cssCodeSplit: false,
    outDir: 'dist',
  },
});
