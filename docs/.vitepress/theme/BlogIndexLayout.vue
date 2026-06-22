<script setup lang="ts">
import { data as posts } from '../../blog/posts.data'
</script>

<template>
  <section id="blog" class="container mx-auto pb-8">
    <h2 class="text-center text-4xl md:text-5xl font-semibold py-8">Blog</h2>
    <div class="flex gap-x-1 lg:gap-x-4">
      <div class="w-full py-8 px-4 bg-surface-0 dark:bg-surface-900 rounded-lg">
        <div
          v-if="posts.length"
          class="grid lg:grid-cols-4 sm:grid-cols-2 md:gap-x-8 gap-x-4 gap-y-8 md:gap-y-4 mt-8 md:mt-0"
        >
          <div v-for="entry in posts" class="relative group" :key="entry.url">
            <img
              v-if="entry.frontmatter.image"
              :src="entry.frontmatter.image"
              :alt="entry.frontmatter.title"
              class="rounded-lg md:group-hover:scale-105 transition-transform duration-500 border"
            />
            <span
              class="block mt-3 w-0 group-hover:w-3/4 transition-all duration-500 h-0.5 bg-primary-500"
            ></span>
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
        <div v-else class="w-full flex items-center flex-col py-16">
          <h3 class="text-2xl md:text-3xl font-bold">Aún no hemos escrito lo que buscas</h3>
          <p class="mt-2">De momento no tenemos ninguna entrada en el blog.</p>
        </div>
      </div>
    </div>
  </section>
</template>
