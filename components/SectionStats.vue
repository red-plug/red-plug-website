<template>
  <div class="container mx-auto mt-16 px-4">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      <div v-for="stat in stats" :key="stat.label" class="flex flex-col items-center">
        <span class="text-4xl md:text-5xl font-bold text-primary-500 font-serif">{{ stat.value }}</span>
        <span class="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-400">{{ stat.label }}</span>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
const stats = [
  { value: '5+', label: 'Proyectos entregados' },
  { value: '4', label: 'Integrantes' },
  { value: '10+', label: 'Años de experiencia combinada' },
  { value: '100%', label: 'Clientes satisfechos' },
]
</script>
