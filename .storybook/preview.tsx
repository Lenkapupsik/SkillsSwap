import type { Preview } from '@storybook/react-vite';
import '../src/styles/index.css';

document.documentElement.lang = 'ru';
document.documentElement.dataset.theme = 'light';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },

    a11y: {
      test: 'todo'
    }
  }
};

export default preview;
