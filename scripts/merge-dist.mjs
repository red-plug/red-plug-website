import { cpSync, existsSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const root = resolve(__dirname, '..')

const vueDist = join(root, 'dist')
const vpDist = join(root, 'docs', '.vitepress', 'dist')
const output = vueDist

if (!existsSync(vpDist)) {
  console.error('VitePress dist not found. Run `vitepress build docs` first.')
  process.exit(1)
}

if (!existsSync(output)) {
  mkdirSync(output, { recursive: true })
}

// Copy VitePress output on top of Vue SSG dist.
// Use filter to preserve Vue's index.html (the home page).
cpSync(vpDist, output, {
  recursive: true,
  filter(src) {
    // Never overwrite the home index.html from vite-ssg
    if (src === join(vpDist, 'index.html')) return false
    return true
  },
})

console.log('✓ Merged VitePress dist into Vue SSG dist →', output)
