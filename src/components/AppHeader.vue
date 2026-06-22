<script setup lang="ts">
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import AppLogo from './AppLogo.vue'
import AppMenu from './AppMenu.vue'
import DarkModeSwitch from './DarkModeSwitch.vue'

const showMenu = ref(false)

const toggleMenu = () => {
  showMenu.value = !showMenu.value
}
</script>

<template>
  <Drawer v-model:visible="showMenu">
    <template #header>
      <AppLogo />
    </template>
    <AppMenu @item-click="toggleMenu" />
  </Drawer>
  <header class="sticky top-0 py-2 z-50 backdrop-blur-md">
    <div class="container mx-auto px-2">
      <nav class="flex justify-between p-2 items-center">
        <div class="block md:hidden">
          <Button
            class="shadow-md"
            type="button"
            severity="secondary"
            @click="toggleMenu"
            aria-label="Mostrar o esconder menú"
            rounded
            outlined
          >
            <template #icon>
              <Icon icon="heroicons:bars-3" />
            </template>
          </Button>
        </div>
        <div>
          <AppLogo />
        </div>
        <div class="flex items-center">
          <AppMenu class="hidden md:flex" />
          <DarkModeSwitch />
        </div>
      </nav>
    </div>
  </header>
</template>
