<script setup lang="ts">
import Title from './Title.vue';
</script>

<template>
  <header class="bg-primary w-full min-h-16 flex items-center px-4 shadow-md">
    <RouterLink :to="{ name: 'stocks', params: {}, query: {} }">
      <Title class="mr-8 text-surface!">Stocks Pulse</Title>
    </RouterLink>
  </header>
</template>