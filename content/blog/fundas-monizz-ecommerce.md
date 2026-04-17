---
title: 'Fundas Monizz — Tienda en línea'
description: 'Una tienda ecommerce completa para fundas de celular, con catálogo, carrito de compras y pasarela de pago.'
image: '/images/blog/fundas-monizz-ecommerce/1.webp'
tags: ['Proyecto']
weight: 5
publishedAt: '2025-04-17T12:00:00+00:00'
authorName: 'Fernando Barajas'
authorUrl: 'https://github.com/FernandoB5757'
authorImage: 'https://avatars.githubusercontent.com/u/88857122'
---

Fundas Monizz es una tienda en línea dedicada a la venta de fundas para celular. El proyecto nació de la necesidad de ofrecer una experiencia de compra moderna, rápida y confiable para un catálogo amplio de productos. Puedes visitarla en [fundasmonizz.com](https://fundasmonizz.com/).

## Decisiones tecnológicas

Para construir esta tienda elegimos un stack que priorizara rendimiento, experiencia de usuario y escalabilidad:

### Nuxt 4 + Vue 3
Nuxt 4 como framework full-stack nos permitió aprovechar renderizado del lado del servidor (SSR) para mejorar el SEO y los tiempos de carga inicial. Vue 3 con Composition API facilita una organización limpia del código y reactividad eficiente en todo el frontend.

### Apollo GraphQL
Toda la comunicación con el backend se realiza a través de GraphQL usando Apollo Client. Esto nos da consultas tipadas, caching inteligente y la flexibilidad de pedir exactamente los datos que cada vista necesita, sin over-fetching.

### PrimeVue + TailwindCSS
PrimeVue nos proporcionó componentes UI robustos y accesibles —carruseles, diálogos, formularios, selects, etc.— mientras que TailwindCSS nos dio libertad total para personalizar el diseño visual sin escribir CSS custom innecesario. La combinación resulta en una interfaz pulida y consistente.

### Pinia
Para el manejo de estado global —carrito de compras, sesión de usuario, preferencias— usamos Pinia, la solución oficial de Vue para stores. Su API intuitiva y soporte nativo para TypeScript hacen que el estado sea predecible y fácil de depurar.

## Características principales

**Catálogo de productos:** Navegación por categorías y marcas, con filtros dinámicos y búsqueda. Cada producto cuenta con galería de imágenes, variantes, precios y calificaciones.

**Carrito de compras:** Gestión completa del carrito con actualización de cantidades, eliminación de productos y cálculo de totales en tiempo real.

**Proceso de checkout:** Flujo de pago paso a paso, incluyendo dirección de envío, método de pago y confirmación de pedido.

**Autenticación de usuarios:** Registro, inicio de sesión, recuperación de contraseña y panel de cliente donde se pueden consultar pedidos anteriores y gestionar datos personales.

**SEO optimizado:** Gracias al SSR de Nuxt y al módulo `@nuxtjs/seo`, cada página de producto y categoría genera meta tags dinámicos, sitemap automático y URLs amigables.

**Diseño responsivo:** La tienda se adapta perfectamente a móvil, tablet y escritorio, garantizando una experiencia de compra cómoda en cualquier dispositivo.

## Resultado

Fundas Monizz es un ecommerce funcional, rápido y visualmente atractivo. El stack moderno permite iterar rápidamente sobre nuevas funcionalidades y el rendimiento SSR asegura que los motores de búsqueda indexen correctamente todo el catálogo.

En Red Plug desarrollamos soluciones ecommerce a la medida. Si necesitas una tienda en línea profesional, visita [redplug.com.mx](https://redplug.com.mx) para conocer cómo podemos ayudarte.
