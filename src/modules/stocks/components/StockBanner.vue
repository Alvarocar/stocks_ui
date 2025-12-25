<script setup lang="ts">
import Title from '@/modules/shared/components/Title.vue';

</script>

<template>
  <figure class="relative">
    <img src="@/assets/images/banner.webp" alt="Stocks Pulse Banner"
      class="w-full aspect-[3] md:aspect-[5] object-cover object-bottom" />
    <figcaption class="absolute bottom-0 top-0 my-auto table ml-[10%]">
      <Title class="text-surface!" :level="2">
        Conozca sus acciones,<br /> Manténgase a la vanguardia.</Title>
      <p class="text-surface! w-1/2">
        Supervise el stock actual, los cambios históricos y los indicadores clave en un solo lugar, lo que permite una
        planificación precisa y una gestión proactiva del inventario.
      </p>
    </figcaption>
  </figure>
</template>