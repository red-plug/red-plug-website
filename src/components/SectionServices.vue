<script setup lang="ts">
import ServiceCard from './ServiceCard.vue'
</script>

<template>
  <div class="container mx-auto">
    <h2 class="text-center font-serif text-3xl md:text-4xl font-semibold mt-8">Soluciones</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 px-4 mx:px-0 mt-8 gap-4">
      <ServiceCard
        title="Desarrollo a la medida"
        description="Creamos tu idea desde 0, con nuestras herramientas precreadas y personalizadas para adaptarse a tu negocio, dando la oportunidad de acceder a software de alta calidad a bajo costo"
        icon="heroicons:code-bracket-square"
      />
      <ServiceCard
        title="Editor de contenidos personalizado"
        description="Hemos creado nuestro propio CMS, con una capa de personalización sin límites, nos enfocamos en la estética de tu sitio web, mientras ofrecemos un administrador intuitivo y personalizado"
        icon="heroicons:clipboard-document-list"
      />
      <ServiceCard
        title="Ecommerce personalizado"
        description="Hemos creado nuestra propia plataforma de Ecommerce, con una capa de personalización sin límites, enfocate en vender, nosotros te damos las mejores herramientas de nuestra organización"
        icon="heroicons:shopping-bag"
      />
      <ServiceCard
        title="Hosting optimizado individual"
        description="¿Ya eres nuestro cliente? te ofrecemos un hosting totalmente optimizado y escalable para tu aplicación, con la facilidad de mantener actualizado tu proyecto a las últimas versiones"
        icon="heroicons:server-stack"
      />
    </div>
  </div>
</template>
