<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import type { TeamMember } from '../types/index'

const route = useRoute()

type TeamModules = Record<string, { default: TeamMember }>
const teamModules = import.meta.glob('../data/team/*.json', {
  eager: true,
}) as TeamModules

const teamData = Object.fromEntries(
  Object.entries(teamModules).map(([path, mod]) => {
    const key = path.match(/\/(\w+)\.json$/)?.[1] ?? ''
    return [key, mod.default]
  }),
)

const agent = computed<TeamMember | null>(() => {
  const key = route.query.agent as string | undefined
  if (!key) return null
  return teamData[key] ?? null
})

const showMessage = ref(false)

const contact = () => {
  window.open(`https://wa.me/523329156122?text=Estoy%20interesado%20en%20sus%20servicios`, '_blank')
}

onMounted(() => {
  setTimeout(() => {
    showMessage.value = true
  }, 1500)
  setTimeout(() => {
    showMessage.value = false
  }, 5000)
})
</script>

<template>
  <article
    v-if="agent"
    class="fixed w-10 h-10 right-6 bottom-8 bubble-button rounded-full cursor-pointer"
    @click="contact"
  >
    <img :src="agent.image" :alt="agent.name" class="w-10 h-10 rounded-full" />
    <Transition>
      <span
        v-if="showMessage"
        class="block absolute -left-32 bottom-1 rounded-l-md rounded-tr-md bg-primary-700 text-gray-50 px-2 py-1 text-sm"
      >
        Cotiza conmigo
      </span>
    </Transition>
  </article>
</template>

<style scoped>
.bubble-button {
  inset-block-end: 80px;
  inset-inline-end: 20px;
}

.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
