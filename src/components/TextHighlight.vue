<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

interface Props {
  delay?: number
  duration?: number
  class?: HTMLAttributes['class']
  textEndColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  delay: 0,
  duration: 2000,
  textEndColor: 'inherit',
})

const isHydrated = ref(false)

onMounted(() => {
  requestAnimationFrame(() => {
    isHydrated.value = true
  })
})

const delayMs = computed(() => `${props.delay}ms`)
const durationMs = computed(() => `${props.duration}ms`)
</script>

<template>
  <span :class="cn('inline-block px-1 pb-1', isHydrated ? 'animated-highlight' : '', props.class)">
    <slot />
  </span>
</template>

<style scoped>
@keyframes background-expand {
  0% {
    background-size: 0% 100%;
  }
  100% {
    background-size: 100% 100%;
  }
}

@keyframes text-color-change {
  0% {
    color: inherit;
  }
  100% {
    color: v-bind(textEndColor);
  }
}

.animated-highlight {
  background-size: 0% 100%;
  background-repeat: no-repeat;
  background-position: left center;
  animation:
    background-expand v-bind(durationMs) ease-in-out v-bind(delayMs) forwards,
    text-color-change v-bind(durationMs) ease-in-out v-bind(delayMs) forwards;
}
</style>
