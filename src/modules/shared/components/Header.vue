<script setup lang="ts">
import { ref, type HTMLAttributes } from 'vue';
import Input from './form/Input.vue';
import Title from './Title.vue';

interface Emit {
  onSearch: [query: string];
}

interface Props extends /* @vue-ignore */ HTMLAttributes {
  placeholderSearch?: string;
}

const emit = defineEmits<Emit>();
const props = defineProps<Props>();

const search = ref('');

const submitForm = () => {
  emit('onSearch', search.value);
};
</script>

<template>
  <header class="bg-primary w-full min-h-16 flex items-center px-4 shadow-md">
    <Title class="mr-8 text-surface!">Stocks Pulse</Title>
    <form @submit.prevent="submitForm" class="w-full md:w-1/3">
      <Input v-model="search" :placeholder="placeholderSearch" class="bg-background text-text-primary w-full my-4" />
    </form>
  </header>
</template>