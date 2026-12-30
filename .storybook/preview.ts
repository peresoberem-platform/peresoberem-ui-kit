import "../src/styles/tailwind.css";
import "../src/index.css";
import "../src/fonts.css";
import "./preview.css";
import type { Preview } from '@storybook/react-vite'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    },

    backgrounds: {
      options: {
        page: { name: '--color-general-white', value: 'var(--color-general-white)' },
        inverse: { name: '--color-general-black', value: 'var(--color-general-black)' },
        surface: { name: '--color-general-grey-light', value: 'var(--color-general-grey-light)' },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'page' },
  },
};

export default preview;
