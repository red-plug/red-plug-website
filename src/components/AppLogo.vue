<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/utils/cn'

interface AppLogoProps {
  imgClassName?: string
}

const props = withDefaults(defineProps<AppLogoProps>(), {
  imgClassName: '',
})

const getImgClass = computed(() =>
  cn('h-10 md:h-14 inline-block mr-2', props.imgClassName),
)
</script>

<template>
  <div class="font-serif text-1xl sm:text-3xl group">
    <a href="/">
      <div class="flex items-center">
        <img
          src="/logo/red-plug-responsive.svg"
          :class="getImgClass"
          alt="Red Plug Logo"
        />
        <h3 class="hidden sm:block md:hidden">RP</h3>
        <h3 class="hidden md:block">Red Plug</h3>
      </div>
    </a>
  </div>
</template>
