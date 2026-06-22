<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AnimatedPresentation from './AnimatedPresentation.vue'
import type { Project } from '../types/index'

type ProjectModules = Record<string, { default: Project }>
const modules = import.meta.glob('../data/projects/*.json', {
  eager: true,
}) as ProjectModules

const projects = ref<Project[]>(
  Object.values(modules)
    .map((m) => m.default)
    .sort((a, b) => a.weight - b.weight)
    .slice(0, 15),
)

const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
</script>

<template>
  <div v-if="projects.length" class="container mx-auto mt-16 overflow-x-hidden">
    <h2 class="text-center font-serif text-3xl md:text-4xl font-semibold mt-8">
      Nuestros proyectos
    </h2>
    <div class="mt-8">
      <AnimatedPresentation
        v-if="mounted"
        :presentation="projects"
        autoplay
        :duration="3000"
      />
    </div>
  </div>
</template>
