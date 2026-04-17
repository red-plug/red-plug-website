<template>
  <div class="container mx-auto mt-16" v-if="projects">
    <h2 class="text-center font-serif text-3xl md:text-4xl font-semibold mt-8">
      Nuestros proyectos
    </h2>
    <div class="mt-8">
      <ClientOnly>
        <AnimatedPresentation :presentation="projects" autoplay :duration="3000"/>
        <template #fallback>
          <div class="mx-auto px-4 py-4 md:py-10 md:max-w-5xl md:px-8">
            <div class="relative grid grid-cols-1 gap-10 md:gap-20 md:grid-cols-3">
              <div class="col-span-1 md:col-span-2 flex justify-center">
                <div class="h-64 sm:h-72 md:h-64 w-full max-w-lg rounded-3xl bg-surface-200 dark:bg-surface-800 animate-pulse"></div>
              </div>
              <div class="flex flex-col justify-between py-4 gap-4">
                <div class="h-8 w-3/4 rounded bg-surface-200 dark:bg-surface-800 animate-pulse"></div>
                <div class="h-20 w-full rounded bg-surface-200 dark:bg-surface-800 animate-pulse"></div>
                <div class="h-10 w-24 rounded bg-surface-200 dark:bg-surface-800 animate-pulse"></div>
              </div>
            </div>
          </div>
        </template>
      </ClientOnly>
    </div>
  </div>
</template>
<script setup lang="ts">
const { data: projects } = await useAsyncData('home-entries', () => queryCollection('projects')
                                                                .order('weight', 'ASC')
                                                                .limit(15)
                                                                .all())
</script>
