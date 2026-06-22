<script setup lang="ts">
import { useSeoMeta } from '@unhead/vue'
import SectionWelcome from '../components/SectionWelcome.vue'
import SectionProjects from '../components/SectionProjects.vue'
import SectionServices from '../components/SectionServices.vue'
import SectionContact from '../components/SectionContact.vue'

useSeoMeta({
  title: 'Red Plug | Inicio',
  ogTitle: 'Red Plug',
  description: 'Red Plug es una organización que busca impulsar el negocio de las personas en internet, ofreciendo software modular y escalable, tu primer proyecto no tiene porque ser una limitante, te ayudamos a escalar a tu ritmo',
  ogDescription: 'Red Plug ofrece software modular y escalable, ¿quieres empezar por algo pequeño y poco a poco escalarlo? somos tu mejor opción',
  ogImage: '/images/blog/red-plug-website-2/1.webp',
})
</script>

<template>
  <section id="welcome" class="scroll-mt-24">
    <SectionWelcome />
  </section>
  <section id="projects" class="scroll-mt-24 overflow-x-hidden">
    <SectionProjects />
  </section>
  <section id="services" class="scroll-mt-24">
    <SectionServices />
  </section>
  <section id="contact" class="scroll-mt-24">
    <SectionContact />
  </section>
</template>
