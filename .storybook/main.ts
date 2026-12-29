import type { StorybookConfig } from '@storybook/react-vite';
import svgr from 'vite-plugin-svgr';
import tailwindcss from '@tailwindcss/vite';
import { packageAliases } from '../packageAliases.ts';

const config: StorybookConfig = {
  "stories": [
    {
      directory: "../src/components",
      files: "**/*.stories.@(js|jsx|mjs|ts|tsx)",
    },
    {
      directory: "../src/foundations",
      files: "**/*.stories.@(js|jsx|mjs|ts|tsx)",
      titlePrefix: "Foundations",
    },
  ],
  "addons": [
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "storybook-addon-tag-badges",
    "@storybook/addon-mcp"
  ],
  "framework": "@storybook/react-vite",
  async viteFinal(config) {
    config.plugins = [tailwindcss(), ...(config.plugins ?? []), svgr({
      svgrOptions: {
        replaceAttrValues: {
          '#101820': 'currentColor',
          '#000000': 'currentColor',
          '#000': 'currentColor',
        },
      },
    })];
    config.resolve = {
      ...config.resolve,
      alias: packageAliases,
    };
    return config;
  },
};
export default config;