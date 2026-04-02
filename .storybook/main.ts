import type { StorybookConfig } from '@storybook/react-vite';
import svgr from 'vite-plugin-svgr';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-styling-webpack"
  ],
  "framework": "@storybook/react-vite",
  async viteFinal(config) {
    config.plugins = [...(config.plugins ?? []), svgr({
      svgrOptions: {
        replaceAttrValues: {
          '#101820': 'currentColor',
          '#000000': 'currentColor',
          '#000': 'currentColor',
        },
      },
    })];
    return config;
  },
};
export default config;