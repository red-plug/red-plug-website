<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useData, Content } from 'vitepress'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import BlogPostLayout from './BlogPostLayout.vue'
import BlogIndexLayout from './BlogIndexLayout.vue'

const { frontmatter } = useData()

onMounted(() => {
  const stored = localStorage.getItem('color-scheme')
  const isDark =
    stored === 'dark' ||
    (stored === 'auto' || !stored
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false)
  document.documentElement.classList.toggle('dark', isDark)
})
</script>

<template>
  <div class="font-sans">
    <AppHeader />
    <main class="min-h-screen">
      <BlogPostLayout v-if="frontmatter.layout === 'blog-post'" />
      <BlogIndexLayout v-else-if="frontmatter.layout === 'blog-index'" />
      <div v-else class="md:h-0.5">
        <section class="mb-16">
          <div class="container mx-auto bg-surface-50 dark:bg-surface-900 md:rounded-lg">
            <div class="max-w-4xl mx-auto pb-8">
              <div class="md:mt-8 p-8 md:px-4 prose dark:prose-invert max-w-none">
                <Content />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
    <AppFooter />
  </div>
</template>
