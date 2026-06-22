# Red Plug Website — AGENTS.md

## Stack
- **Vue 3** + Vite + `vite-ssg` for the home page (`/`)
- **VitePress** for static content: `/nosotros`, `/aviso-de-privacidad`, `/blog`, `/blog/:slug`
- **TypeScript** strict mode (`vue-tsc --noEmit`)
- **pnpm** — sole package manager; do not use npm or yarn
- **Tailwind CSS v4** via `@tailwindcss/vite` (shared between Vue and VitePress builds)
- **PrimeVue 4** (custom `red-plug` preset in `themes/default.ts`), registered components: `Button`, `Textarea`, `Drawer`, `Fluid`, `FloatLabel`, `Avatar`, `ScrollTop`, `ImageCompare`
- **@unhead/vue** for SEO meta in the Vue app (`useSeoMeta`)
- **@iconify/vue** for icons (heroicons + cib collections bundled at build time)
- **motion-v** for animations, **vue3-lottie** for Lottie (loaded as async component)
- **@fontsource/raleway** + **@fontsource/sora** for fonts
- **Jest** + `@vue/test-utils` for unit/component tests

## Commands
| Command | What |
|---|---|
| `pnpm dev` | Vue dev server (home only) |
| `pnpm dev:docs` | VitePress dev server (blog/static pages) |
| `pnpm build` | Full production build: vite-ssg + vitepress + merge |
| `pnpm preview` | Preview Vue SSG output |
| `pnpm test` | Run Jest tests |
| `pnpm test:watch` | Jest in watch mode |
| `pnpm test:coverage` | Jest with coverage report |
| `pnpm typecheck` | Run `vue-tsc --noEmit` |

## CI
- **`test.yml`** — runs on every push to `main` and on PRs: Jest, typecheck, build verification. Does not deploy.
- **`deploy.yml`** — runs only when `test.yml` succeeds on `main` (or manually via `workflow_dispatch`). Builds and publishes to GitHub Pages.

## Directory structure
```
project root/
├── src/                    ← Vue 3 app source (home page only)
│   ├── main.ts
│   ├── App.vue
│   ├── router/index.ts
│   ├── layouts/DefaultLayout.vue
│   ├── pages/Home.vue
│   ├── components/
│   ├── composables/
│   ├── assets/css/tailwind.css
│   ├── data/projects/      ← JSON project data
│   └── data/team/          ← JSON team member data
├── docs/                   ← VitePress source
│   ├── .vitepress/
│   │   ├── config.ts
│   │   └── theme/          ← custom theme (Layout, BlogPostLayout, BlogIndexLayout)
│   ├── blog/               ← blog posts (*.md) + posts.data.ts loader
│   ├── nosotros.md
│   └── aviso-de-privacidad.md
├── public/                 ← static assets (images, fonts, robots.txt, sitemap.xml)
│   ├── a/, f/, g/, w/      ← redirect pages for /?agent= links
├── scripts/
│   └── merge-dist.mjs      ← merges vite-ssg dist + vitepress dist
├── tests/                  ← Jest tests (mirrors src/ structure)
├── themes/default.ts       ← PrimeVue custom preset
├── index.html              ← Vue app entry HTML
├── vite.config.ts
├── tailwind.config.ts
└── jest.config.cjs
```

## Content

### Blog posts (`docs/blog/*.md`)
Frontmatter fields: `title`, `description`, `image`, `tags[]`, `weight`, `publishedAt`, `authorName`, `authorUrl`, `authorImage`, `layout: blog-post`

Blog images → `public/images/blog/<slug>/*.webp` (must be `.webp`)

### Projects (`src/data/projects/*.json`)
Fields: `title`, `description`, `image`, `url`, `weight`

Loaded at build time via `import.meta.glob` in `SectionProjects.vue`.

### Team (`src/data/team/*.json`)
Fields: `name`, `lastName`, `image`, `role`, `number?`, `email`, `linkedin`, `github`, `twitter?`, `portfolio?`, `calendly?`

File names (`a.json`, `f.json`, `g.json`, `w.json`) correspond to `/?agent=a` etc.

## Routes
- `/` — home (Vue SSG): welcome, projects, services, contact sections
- `/blog` — blog index (VitePress, ordered by `weight DESC`)
- `/blog/:slug` — single post (VitePress)
- `/nosotros` — about page (VitePress)
- `/aviso-de-privacidad` — privacy notice (VitePress)

Redirects: `/a`, `/f`, `/g`, `/w` → `/?agent=a` etc. (static HTML in `public/{a,f,g,w}/index.html`)

## Build pipeline

```
vite-ssg build → dist/index.html + assets
vitepress build docs → docs/.vitepress/dist/
scripts/merge-dist.mjs → dist/ (GitHub Pages)
```

The merge script copies VitePress output on top of the Vue SSG output, but never overwrites `index.html` (which belongs to the Vue app).

## Architecture notes
- **Shared components**: `AppHeader`, `AppFooter`, `AppLogo` are in `src/components/` and imported from both the Vue app and the VitePress theme via an `@` alias pointing to `src/`.
- **Dark mode**: `.dark` class on `<html>` — managed by `useColorScheme` composable (persists to `localStorage`).
- **AgentBubble**: reads `?agent=` query param, loads `src/data/team/{agent}.json`, shows WhatsApp CTA.
- **Contact form**: opens WhatsApp `wa.me/523329156122` with message body.
- **Styling**: Raleway (sans/body), Sora (serif/titles). Custom CSS variables `--color-red-plug-{50-950}`. PrimeVue CSS layers: `tailwind-base, primevue, tailwind-utilities`.
- **Navigation between builds**: links between the Vue home and VitePress pages use plain `<a href>` (full page load), not `<RouterLink>`.

## Agent skills

| Skill | Path | When to use |
|-------|------|-------------|
| `vue-best-practices` | `.agents/skills/vue-best-practices/` | Any `.vue` file, composables, reactivity |
| `javascript-typescript-jest` | `.agents/skills/javascript-typescript-jest/` | Writing or modifying tests |

## Conventions
- All `.vue` files use `<script setup lang="ts">` (Composition API)
- Component style: PascalCase, single file components
- Images: always `.webp` format
- Blog: add yourself as author, set `weight` one higher than current max
- Icons: use `<Icon icon="heroicons:...">` from `@iconify/vue`; only heroicons and cib collections are bundled
- Tests: placed in `tests/` at project root, mirroring `src/` structure
