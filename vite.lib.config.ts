import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import dts from 'vite-plugin-dts';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = typeof __dirname !== 'undefined'
  ? __dirname
  : path.dirname(fileURLToPath(import.meta.url));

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
  ],
  build: {
    lib: {
      entry: path.resolve(dirname, 'src/index.ts'),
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
