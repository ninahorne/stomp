import type { StorybookConfig } from '@storybook/react-vite'

// Storybook reuses the project's vite.config.ts, but it only renders src/
// components: the plugins that build the Worker, generate the route tree or
// inject the TanStack devtools have nothing to do here (and the Cloudflare
// plugin cannot run inside the Storybook dev server). Tailwind stays, since
// the components are styled with it.
const APP_ONLY_PLUGINS = ['cloudflare', 'tanstack', 'devtools']

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (viteConfig) => {
    // A "plugin" can be a nested array: cloudflare() returns several at once.
    const isAppOnly = (plugin: unknown): boolean => {
      if (Array.isArray(plugin)) return plugin.some(isAppOnly)

      const name =
        plugin && typeof plugin === 'object' && 'name' in plugin
          ? String(plugin.name)
          : ''

      return APP_ONLY_PLUGINS.some((appOnly) => name.includes(appOnly))
    }

    viteConfig.plugins = (viteConfig.plugins ?? []).filter(
      (plugin) => !isAppOnly(plugin),
    )

    return viteConfig
  },
}

export default config
