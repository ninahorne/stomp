import type { Preview } from '@storybook/react-vite'
// Same global styles the app loads in src/main.tsx: the Figtree font,
// Tailwind and the HeroUI theme tokens from src/styles.css.
import '@fontsource-variable/figtree'
import '../src/styles.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: { test: 'todo' },
  },
}

export default preview
