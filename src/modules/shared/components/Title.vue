<script setup lang="ts">
import { useAttrs } from 'vue';

  interface Props {
    level?: 1 | 2 | 3
  }

  const { level = 1 } = defineProps<Props>();
  const attrs = useAttrs()
</script>

<template>
  <h1 v-if="level === 1" class="text-4xl font-bold mb-4 text-text-primary" v-bind="attrs">
    <slot></slot>
  </h1>
  <h2 v-else-if="level === 2" class="text-2xl font-semibold mb-2 text-text-primary" v-bind="attrs">
    <slot></slot>
  </h2>
  <h3 v-else class="text-xl font-medium text-text-primary mb-1" v-bind="attrs">
    <slot></slot>
  </h3>
</template>