<script setup lang="ts">
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'
import AgentBubble from '../components/AgentBubble.vue'
import ScrollTop from 'primevue/scrolltop'
</script>

<template>
  <main>
    <AppHeader />
    <slot />
    <ScrollTop />
    <AgentBubble />
    <footer>
      <AppFooter />
    </footer>
  </main>
</template>
