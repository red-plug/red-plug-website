import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'
import { setupInspiraUI } from '@inspira-ui/plugins'

export default <Partial<Config>>{
  darkMode: ['selector', '.dark'],
  plugins: [require('tailwindcss-primeui'), animate, setupInspiraUI],
  content: [
    './src/**/*.{js,vue,ts}',
    './docs/**/*.{js,vue,ts,md}',
    './themes/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Raleway', 'sans-serif'],
        serif: ['Sora', 'serif'],
      },
      colors: {
        'red-plug': {
          '50': 'rgb(var(--color-red-plug-50))',
          '100': 'rgb(var(--color-red-plug-100))',
          '200': 'rgb(var(--color-red-plug-200))',
          '300': 'rgb(var(--color-red-plug-300))',
          '400': 'rgb(var(--color-red-plug-400))',
          '500': 'rgb(var(--color-red-plug-500))',
          '600': 'rgb(var(--color-red-plug-600))',
          '700': 'rgb(var(--color-red-plug-700))',
          '800': 'rgb(var(--color-red-plug-800))',
          '900': 'rgb(var(--color-red-plug-900))',
          '950': 'rgb(var(--color-red-plug-950))',
        },
      },
    },
  },
}
