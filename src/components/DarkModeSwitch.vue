<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Icon } from '@iconify/vue'
import { useColorScheme } from '../composables/useColorScheme'

const themes = [
  { key: 'auto' as const, label: 'System', icon: 'heroicons:computer-desktop' },
  { key: 'light' as const, label: 'Light', icon: 'heroicons:sun' },
  { key: 'dark' as const, label: 'Dark', icon: 'heroicons:moon' },
]

const { current, init, set } = useColorScheme()
const index = ref(0)

const selectedTheme = ref(themes[0])

onMounted(() => {
  init()
  const found = themes.findIndex((t) => t.key === current.value)
  index.value = found >= 0 ? found : 0
  selectedTheme.value = themes[index.value]
})

const changeTheme = () => {
  index.value = index.value < 2 ? index.value + 1 : 0
  selectedTheme.value = themes[index.value]
  set(themes[index.value].key)
}
</script>

<template>
  <Button
    class="shadow-md"
    type="button"
    severity="secondary"
    @click="changeTheme"
    aria-label="Cambiar modo oscuro"
    outlined
    rounded
  >
    <template #icon>
      <Icon :icon="selectedTheme.icon" />
    </template>
  </Button>
</template>
