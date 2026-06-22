<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  leftImage?: string
  rightImage?: string
}>()

const dt = ref({
  handle: {
    background: '{primary.600}',
    hoverBackground: '{primary.500}',
  },
})
</script>

<template>
  <ClientOnly>
    <div class="flex justify-center">
      <div class="w-full md:w-3/4">
        <ImageCompare class="shadow-lg rounded-2xl" :dt="dt">
          <template #left>
            <img :src="props.leftImage" alt="Before" />
          </template>
          <template #right>
            <img :src="props.rightImage" alt="After" />
          </template>
        </ImageCompare>
      </div>
    </div>
  </ClientOnly>
</template>
