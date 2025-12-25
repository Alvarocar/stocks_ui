<script setup lang="ts">
import type { InputHTMLAttributes } from 'vue';
  interface Props extends /* @vue-ignore */ InputHTMLAttributes {
    variant?: 'primary' | 'secondary'
  }

  const { variant = 'primary' } = defineProps<Props>();
  const model = defineModel();
</script>

<template>
  <input 
    class="border-b-1 rounded-t-md focus-visible:outline-0 p-2 rounded"
    :class="variant === 'primary' ? 'border-border' : 'border-text-secondary'"
    v-model="model"
/>
</template>