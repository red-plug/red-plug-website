# Red Plug Website — AGENTS.md

## Stack
- **Nuxt 4** (latest) + Vue 3 Composition API (`<script setup lang="ts">`)
- **TypeScript** strict mode, type checking enabled (`typescript.typeCheck: true`)
- **pnpm** — sole package manager; do not use npm or yarn
- **Tailwind CSS** via `@nuxtjs/tailwindcss`, `tailwindcss-primeui`, `tailwindcss-animate`
- **PrimeVue 4** (Aura theme → custom `red-plug` preset via `@primeuix/themes`), only whitelisted components used: `Button`, `Textarea`, `Drawer`, `Fluid`, `FloatLabel`, `Avatar`
- **Nuxt Content v3** — uses `queryCollection()` API, **NOT** the v2 `queryContent()`/`useContent()`
- **motion-v** for animations, **vue3-lottie** for Lottie (client-only plugin)
- **@nuxt/icon** — heroicons only, whitelist in `nuxt.config.ts:icon.clientBundle.icons`
- **@nuxt/image**, **@nuxt/fonts**, **@nuxtjs/color-mode** (class `.dark`), **@nuxtjs/robots**
- **Jest** + `@vue/test-utils` for unit/component tests

## Commands
| Command | What |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build` | Prod build |
| `pnpm generate` | Static site generation (SSG) |
| `pnpm preview` | Preview SSG output |
| `pnpm postinstall` | Auto-runs `nuxt prepare` |
| `pnpm test` | Run Jest tests |
| `pnpm test:watch` | Jest in watch mode |
| `pnpm test:coverage` | Jest with coverage report |
| `pnpm typecheck` | Run `nuxt typecheck` |

## CI
- **`test.yml`** — runs on every push to `main` and on PRs: Jest, typecheck, build verification. Does not deploy.
- **`deploy.yml`** — runs only when `test.yml` succeeds on `main` (or manually via `workflow_dispatch`). Builds and publishes to GitHub Pages.

## Directory structure (Nuxt 4)
Nuxt 4 uses `app/` as the default `srcDir`. The `~` alias points to `app/`.

```
project root/
├── app/                   ← source code (srcDir)
│   ├── app.vue
│   ├── assets/
│   ├── components/
│   ├── composables/
│   ├── layouts/
│   ├── pages/
│   ├── plugins/
│   └── utils/
├── content/               ← Nuxt Content collections
├── public/
├── server/
├── themes/                ← PrimeVue preset (imported in nuxt.config.ts)
├── content.config.js
├── nuxt.config.ts
└── tailwind.config.ts
```

## Content

Three collections defined in `content.config.js`:

### `blog/*.md`
Frontmatter fields: `title`, `description`, `image`, `tags[]`, `weight`, `publishedAt`, `authorName`, `authorUrl`, `authorImage`
> Note: README example shows old frontmatter keys (`publishDate`, `authorLink`). Actual schema uses `publishedAt` and `authorUrl`.

Blog images → `public/images/blog/<slug>/*.webp` (must be `.webp`)

### `projects/*.json`
Fields: `title`, `description`, `image`, `url`, `weight`

### `team/*.json`
Fields: `name`, `lastName`, `image`, `role`, `number?`, `email`, `linkedin`, `github`, `twitter?`, `portfolio?`, `calendly?`

File names (`a.json`, `f.json`, `g.json`, `w.json`) correspond to `/?agent=a` etc.

## Routes
- `/` — landing with welcome, projects, services, contact sections
- `/blog` — blog index (ordered by `weight DESC`)
- `/blog/:slug` — single post (redirects to `/blog` if not found)
- `/nosotros` — about page
- `/aviso-de-privacidad` — privacy notice

Redirects: `/a`, `/f`, `/g`, `/w` → `/?agent=a` etc. (triggers contact bubble for that team member)

## Architecture notes
- **Layout**: `app/layouts/default.vue` wraps all pages with header, footer, scroll-top, agent bubble
- **AgentBubble**: reads `?agent=` query param, queries team collection, shows WhatsApp contact CTA
- **Contact form**: opens WhatsApp `wa.me/523329156122` with message body
- **Styling**: fonts — Raleway (sans/body), Sora (serif/titles). Custom CSS variables `--color-red-plug-{50-950}`. Dark mode via `.dark` class on `<html>`.
- **PrimeVue CSS layers**: `tailwind-base, primevue, tailwind-utilities`
- **Nitro prerender**: hardcoded routes list for `@nuxt/image` processed images (`_ipx/s_*`) and redirect routes

## Agent skills
Skills are stored in `.agents/skills/` and symlinked to `.claude/skills/` for Claude Code compatibility.

| Skill | Path | When to use |
|-------|------|-------------|
| `nuxt` | `.agents/skills/nuxt/` | Any Nuxt app work, server routes, modules |
| `vue-best-practices` | `.agents/skills/vue-best-practices/` | Any `.vue` file, composables, reactivity |
| `javascript-typescript-jest` | `.agents/skills/javascript-typescript-jest/` | Writing or modifying tests |

## Conventions
- All `.vue` files use `<script setup lang="ts">` (Composition API)
- Component style: PascalCase, single file components
- Images: always `.webp` format
- Blog: add yourself as author, set `weight` one higher than current max
- Icons: only from the whitelist in `nuxt.config.ts` — if you need a new one, add it there
- Tests: placed in `tests/` at project root, mirroring `app/` structure for components/composables/utils
- Future: Nuxt 5 upgrade planned once stable (Nitro v3, Vite 8)
