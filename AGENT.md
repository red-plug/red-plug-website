# Red Plug Website

Sitio web oficial de **Red Plug** — organización de desarrollo de software que impulsa negocios en internet con software modular y escalable. Desplegado en [redplug.com.mx](https://redplug.com.mx).

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Nuxt 3 (Vue 3) |
| Lenguaje | TypeScript (strict mode) |
| Estilos | TailwindCSS + PrimeVue (tema Aura customizado) + InspiraUI |
| Contenido | Nuxt Content v3 (blog en Markdown, proyectos y equipo en JSON) |
| Fuentes | Raleway (sans, cuerpo de texto), Sora (serif, títulos) |
| Animaciones | vue3-lottie, motion-v, tailwindcss-animate |
| Iconos | @nuxt/icon (Heroicons) |
| Deploy | GitHub Pages vía GitHub Actions (`nuxt build --preset github_pages`) |

## Estructura del proyecto

```
├── app.vue                  # Entry point, usa NuxtLayout + NuxtPage
├── layouts/default.vue      # Layout principal: AppHeader, slot, AgentBubble, AppFooter
├── pages/
│   ├── index.vue            # Landing: Welcome, Projects, Services, Contact
│   ├── nosotros.vue         # Página del equipo
│   ├── aviso-de-privacidad.vue
│   └── blog/                # Páginas de blog (listado y detalle)
├── components/              # Componentes Vue (SectionWelcome, ServiceCard, etc.)
├── composables/             # useMessage, useMouseState
├── content/
│   ├── blog/                # Entradas de blog en Markdown
│   ├── projects/            # Proyectos en JSON
│   └── team/                # Miembros del equipo en JSON
├── content.config.js        # Schemas Zod para las colecciones de contenido
├── assets/css/tailwind.css  # CSS base con variables de color y estilos de blog
├── themes/default.ts        # Preset PrimeVue (Aura) con paleta red-plug
├── tailwind.config.ts       # Config Tailwind: dark mode, fuentes, colores custom
├── nuxt.config.ts           # Config principal de Nuxt
├── plugins/                 # Vue3Lottie (client-only)
├── lib/utils.ts             # Utilidades compartidas
├── server/                  # Server-side (Nitro)
├── public/                  # Assets estáticos (imágenes, logos, lottie)
└── .github/workflows/       # CI/CD: deploy.yml → GitHub Pages
```

## Colores

La paleta principal `red-plug` se define como CSS custom properties en `assets/css/tailwind.css` y se consume tanto en Tailwind (`red-plug-50` a `red-plug-950`) como en PrimeVue (`themes/default.ts`). El color primario es un rojo vibrante (`#FF2638` ≈ red-plug-500).

## Colecciones de contenido

Definidas en `content.config.js` con schemas Zod:

- **blog** (`content/blog/*.md`, tipo `page`) — title, description, image, tags, weight, publishedAt, authorName, authorUrl, authorImage
- **projects** (`content/projects/**.json`, tipo `data`) — title, description, image, url, weight
- **team** (`content/team/*.json`, tipo `data`) — name, lastName, image, role, email, linkedin, github, y opcionales: number, twitter, portfolio, calendly

## Convenciones

- **Idioma**: El sitio está en español (`lang="es"`).
- **Imágenes de blog**: Formato `.webp`, ubicadas en `public/images/blog/<slug>/`.
- **SEO**: Usar `useSeoMeta()` en cada página.
- **Dark mode**: Selector `.dark` vía `@nuxtjs/color-mode`.
- **CSS layers**: Orden `tailwind-base, primevue, tailwind-utilities`. Respetar este orden al agregar estilos.
- **Componentes PrimeVue**: Solo los declarados explícitamente en `nuxt.config.ts` están disponibles (Button, Textarea, Drawer, Fluid, FloatLabel, Avatar, ScrollTop). Agregar nuevos al array `components.include` si se necesitan.
- **Rutas de agentes**: `/a`, `/f`, `/g`, `/w` redirigen a `/?agent=<letra>` (301). Se usan para tracking de agentes comerciales.
- **Blog**: Las entradas requieren frontmatter con los campos definidos en el schema. Ver `README.md` para guía detallada.
- **Prerender**: Las rutas y assets a pre-renderizar se listan explícitamente en `nuxt.config.ts > nitro.prerender.routes`.

## Comandos

```bash
npm run dev        # Servidor de desarrollo
npm run build      # Build de producción
npm run generate   # Generación estática
npm run preview    # Preview del build
```

## Variables de entorno

Referencia en `.env.example`:

| Variable | Uso |
|---|---|
| `API_URL` | URL base de la API (runtime config público: `apiBase`) |
| `SERVER_TOKEN` | Token del servidor (runtime config privado: `serverToken`) |
| `GITHUB_TOKEN` | Token para layers privados de GitHub |
