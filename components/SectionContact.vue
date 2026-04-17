<template>
  <div class="container mx-auto mt-12 px-4">
    <h2 class="text-center font-serif text-3xl md:text-4xl font-semibold mt-8">
      ¿Quieres cotizar o tienes alguna duda?
    </h2>
    <h3 class="text-center mt-4 text-xl font-medium">
      Escríbenos
    </h3>
    <p class="text-center text-sm text-gray-500 dark:text-gray-400 mt-1">
      Respondemos en menos de 24 horas
    </p>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 mt-8 lg:mt-0">
      <div class="col-span-1 flex items-center">
        <form class="w-full mt-8 md:mt-0 flex flex-col gap-y-4" @submit.prevent="submitMessage">
          <Fluid>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FloatLabel>
                <input id="contact-name" v-model="name" type="text"
                  class="w-full rounded-md border border-surface-300 dark:border-surface-600 bg-surface-0 dark:bg-surface-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                <label for="contact-name">Nombre</label>
              </FloatLabel>
              <FloatLabel>
                <input id="contact-email" v-model="email" type="email"
                  class="w-full rounded-md border border-surface-300 dark:border-surface-600 bg-surface-0 dark:bg-surface-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                <label for="contact-email">Email (opcional)</label>
              </FloatLabel>
            </div>
          </Fluid>
          <Fluid>
            <FloatLabel>
              <select id="contact-service" v-model="service"
                class="w-full rounded-md border border-surface-300 dark:border-surface-600 bg-surface-0 dark:bg-surface-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="" disabled></option>
                <option value="Desarrollo a la medida">Desarrollo a la medida</option>
                <option value="CMS personalizado">Editor de contenidos (CMS)</option>
                <option value="Ecommerce">Ecommerce personalizado</option>
                <option value="Hosting">Hosting optimizado</option>
                <option value="Otro">Otro</option>
              </select>
              <label for="contact-service">¿Qué servicio te interesa?</label>
            </FloatLabel>
          </Fluid>
          <Fluid>
            <FloatLabel>
              <Textarea id="message" v-model="message" rows="6" cols="30" class="resize-none" required />
              <label for="message">Tu mensaje:</label>
            </FloatLabel>
          </Fluid>
          <div class="flex justify-end">
            <Button type="submit"
              class="px-8 w-full lg:w-auto transition-transform md:hover:scale-110 duration-300 md:hover:-translate-x-1 md:hover:translate-y-1 dark:text-white"
              aria-label="Enviar formulario">
              Enviar por WhatsApp
            </Button>
          </div>
        </form>
      </div>
      <div class="col-span-1 flex justify-center items-center">
        <ClientOnly>
          <Vue3Lottie animationLink="/animations/animation-06.json" width="80%" height="80%" class="hidden md:block"
            noMargin />
          <Vue3Lottie animationLink="/animations/animation-06.json" width="50%" height="50%" class="block md:hidden"
            noMargin />
        </ClientOnly>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
const { message } = useMessage()
const name = ref('')
const email = ref('')
const service = ref('')

const submitMessage = () => {
  let text = ''
  if (name.value) text += `Hola, soy ${name.value}. `
  if (service.value) text += `Me interesa: ${service.value}. `
  if (message.value) text += message.value
  if (email.value) text += ` (Email: ${email.value})`
  window.open(`https://wa.me/523329156122?text=${encodeURIComponent(text.trim())}`, '_blank')
}
</script>
