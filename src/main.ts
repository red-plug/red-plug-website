import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './router/index'
import PrimeVue from 'primevue/config'
import Ripple from 'primevue/ripple'
import Button from 'primevue/button'
import Textarea from 'primevue/textarea'
import Drawer from 'primevue/drawer'
import Fluid from 'primevue/fluid'
import FloatLabel from 'primevue/floatlabel'
import Avatar from 'primevue/avatar'
import ScrollTop from 'primevue/scrolltop'
import ImageCompare from 'primevue/imagecompare'
import { createHead } from '@unhead/vue/client'
import { addCollection } from '@iconify/vue'
import ThemePreset from '../themes/default'
import heroiconsData from '@iconify-json/heroicons/icons.json'
import cibData from '@iconify-json/cib/icons.json'
import './assets/css/tailwind.css'
import '@fontsource/raleway/400.css'
import '@fontsource/raleway/500.css'
import '@fontsource/raleway/600.css'
import '@fontsource/raleway/700.css'
import '@fontsource/sora/400.css'
import '@fontsource/sora/600.css'
import '@fontsource/sora/700.css'

addCollection(heroiconsData as Parameters<typeof addCollection>[0])
addCollection(cibData as Parameters<typeof addCollection>[0])

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app }) => {
    const head = createHead()
    app.use(head)

    app.use(PrimeVue, {
      theme: {
        preset: ThemePreset,
        options: {
          darkModeSelector: '.dark',
          cssLayer: {
            name: 'primevue',
            order: 'tailwind-base, primevue, tailwind-utilities',
          },
        },
      },
      ripple: true,
    })

    app.directive('ripple', Ripple)
    app.component('Button', Button)
    app.component('Textarea', Textarea)
    app.component('Drawer', Drawer)
    app.component('Fluid', Fluid)
    app.component('FloatLabel', FloatLabel)
    app.component('Avatar', Avatar)
    app.component('ScrollTop', ScrollTop)
    app.component('ImageCompare', ImageCompare)
  },
)
