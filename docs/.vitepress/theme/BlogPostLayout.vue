<script setup lang="ts">
import { computed } from 'vue'
import { useData, Content } from 'vitepress'
import { data as allPosts } from '../../blog/posts.data'

const { frontmatter } = useData()

const day = computed(() => {
  if (!frontmatter.value.publishedAt) return ''
  const d = new Date(frontmatter.value.publishedAt)
  return `${d.getUTCDate().toString().padStart(2, '0')}/${(d.getUTCMonth() + 1).toString().padStart(2, '0')}/${d.getUTCFullYear()}`
})

const latestPosts = computed(() =>
  allPosts
    .filter((p) => p.url !== '/blog/' && p.frontmatter.title !== frontmatter.value.title)
    .slice(0, 4),
)
</script>

<template>
  <div class="md:h-0.5"></div>
  <section id="blog-details" class="mb-16">
    <div class="container mx-auto bg-surface-50 dark:bg-surface-900 md:rounded-lg">
      <div class="max-w-4xl mx-auto pb-8">
        <div class="md:mt-8 p-8 md:px-4">
          <h2
            class="text-center text-4xl md:text-5xl font-semibold py-9 font-serif"
            v-text="frontmatter.title"
          ></h2>
          <span class="mb-4 block text-sm">
            Publicado el {{ day }}
            <span v-if="frontmatter.authorName">
              por
              <a
                v-text="frontmatter.authorName"
                :href="frontmatter.authorUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-primary-500"
              ></a>
            </span>
          </span>
          <img
            v-if="frontmatter.image"
            :src="frontmatter.image"
            :alt="frontmatter.title"
            class="border rounded-lg shadow-lg shadow-primary-500/50 w-full"
          />
          <div id="blog-content" class="my-8">
            <Content />
          </div>
          <a
            v-if="frontmatter.authorUrl"
            class="flex gap-x-4 items-center mt-8"
            :href="frontmatter.authorUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Avatar
              v-if="frontmatter.authorImage"
              :image="frontmatter.authorImage"
              size="xlarge"
              shape="circle"
            />
            <div>
              <h4 v-text="frontmatter.authorName" class="font-semibold text-xl"></h4>
              <span>Integrante de <span class="text-primary-500">Red Plug</span></span>
            </div>
          </a>
        </div>
      </div>
    </div>

    <div
      v-if="latestPosts.length"
      class="container mx-auto bg-surface-0 dark:bg-surface-900 md:rounded-lg mt-8 pb-8 pt-8"
    >
      <div class="mb-8">
        <h2 class="text-3xl md:text-4xl font-semibold text-center">Últimas publicaciones</h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-x-8 gap-x-4 gap-y-8 md:gap-y-4 mt-8 md:mt-0 px-8">
        <div v-for="entry in latestPosts" class="relative group" :key="entry.url">
          <img
            v-if="entry.frontmatter.image"
            :src="entry.frontmatter.image"
            :alt="entry.frontmatter.title"
            class="rounded-lg md:group-hover:scale-105 transition-transform duration-500 border"
          />
          <span class="block mt-3 w-0 group-hover:w-3/4 transition-all duration-500 h-0.5 bg-primary-500"></span>
          <a
            :href="entry.url"
            class="after:absolute after:top-0 after:right-0 after:bottom-0 after:left-0 after:z-[1] after:content-['']"
          >
            <h3
              v-text="entry.frontmatter.title"
              class="mt-1 text-lg md:text-xl font-bold group-hover:text-primary-500 transition-colors duration-500"
            ></h3>
          </a>
          <p v-text="entry.frontmatter.description" class="text-sm md:text-base"></p>
        </div>
      </div>
    </div>
  </section>
</template>
