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
  <div class="hidden">
    <Icon name="heroicons:computer-desktop" />
    <Icon name="heroicons:sun" />
    <Icon name="heroicons:moon" />
    <Icon name="heroicons:arrow-right" />
    <Icon name="heroicons:arrow-left" />
  </div>
</template>
<script setup lang="ts">
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Red Plug',
        url: 'https://redplug.com.mx',
        logo: 'https://redplug.com.mx/logo/red-plug.svg',
        description: 'Organización de desarrollo de software que impulsa negocios en internet con software modular y escalable.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Zapopan',
          addressRegion: 'Jalisco',
          addressCountry: 'MX',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'contacto@redplug.com.mx',
          contactType: 'customer service',
        },
        sameAs: [
          'https://www.linkedin.com/company/red-plug',
          'https://github.com/red-plug',
          'https://www.instagram.com/redplugmx/',
        ],
      }),
    },
  ],
})
</script>
