import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitepress'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  title: 'Red Plug',
  description: 'Red Plug — software modular y escalable',
  lang: 'es',
  base: '/',
  head: [
    [
      'script',
      {
        src: 'https://analytics.ahrefs.com/analytics.js',
        'data-key': 'XLSOG9giSV+ZdWNOfyrkfA',
        async: 'true',
      },
    ],
  ],
  ignoreDeadLinks: true,
  markdown: {
    theme: {
      light: 'slack-ochin',
      dark: 'one-dark-pro',
    },
    languages: ['js', 'json', 'html', 'php', 'sql', 'vue', 'bash', 'blade'],
    attrs: {
      enable: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '../../src'),
      },
    },
    publicDir: path.resolve(__dirname, '../../public'),
  },
  themeConfig: {
    search: { provider: 'local' },
  },
})
