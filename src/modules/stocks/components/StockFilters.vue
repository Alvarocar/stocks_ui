<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { useQuery } from '@pinia/colada';
import Input from '@/modules/shared/components/form/Input.vue';
import { useStockFilters } from '../hooks/useStockFilters.hook';
import { StocksRepositoryInstance } from '@/modules/shared/repositories/stocks.respository';

const { data } = useQuery({
  key: ['stock-filters'],
  query: async () => {
    const response = await StocksRepositoryInstance.getFilters();
    return response;
  },
  staleTime: Infinity,
});

const actions = computed(() => {
  if (!data.value) {
    return [];
  }
  return data.value.actions.options;
});

const ratings = computed(() => {
  if (!data.value) {
    return [];
  }
  return data.value.ratings.options;
});

const { setFilters, clearFilters, stocksQuery } = useStockFilters();

const formState = ref({
  symbol: stocksQuery.value.symbol || '',
  company: stocksQuery.value.company || '',
  action: stocksQuery.value.action || '',
  rating: stocksQuery.value.rating_to || '',
});


function handleSubmit() {
  const newQuery: Record<string, string> = {};
  if (formState.value.symbol) {
    newQuery.symbol = formState.value.symbol;
  }
  if (formState.value.company) {
    newQuery.company = formState.value.company;
  }
  if (formState.value.action) {
    newQuery.action = formState.value.action;
  }
  if (formState.value.rating) {
    newQuery.rating_to = formState.value.rating;
  }
  setFilters(newQuery);
}

function handleReset() {
  formState.value = {
    symbol: '',
    company: '',
    action: '',
    rating: '',
  };
  clearFilters();
}

</script>

<template>
  <form class="flex mx-auto flex-col gap-4 w-9/10" @submit.prevent="handleSubmit" @reset.prevent="handleReset">
    <div class="flex flex-col items-start">
      <label for="search-by-symbol" class="text-text-secondary">Buscar por Ticket</label>
      <Input v-model="formState.symbol" id="search-by-symbol" class="bg-surface-alt w-full focus-visible:bg-surface-alt" />
    </div>
    <div class="flex flex-col items-start">
      <label for="search-by-company" class="text-text-secondary">Buscar por Compañía</label>
      <Input v-model="formState.company" id="search-by-company" class="bg-surface-alt w-full focus-visible:bg-surface-alt" />
    </div>
      <div class="flex flex-col items-start">
        <label for="search-by-action" class="text-text-secondary">Buscar por Cambio de valor</label>
        <select v-model="formState.action" id="search-by-action" class="bg-surface-alt w-full focus-visible:bg-surface-alt border-b rounded-t-md focus-visible:outline-0 p-2 rounded">
          <option value="" selected disabled hidden>Cambio de Valor</option>
          <option v-for="action in actions" :key="action" :value="action">{{ action }}</option>
        </select>
      </div>
    <div class="flex flex-col items-start">
      <label for="search-by-rating" class="text-text-secondary">Buscar por Recomendación</label>
      <select v-model="formState.rating" id="search-by-rating" class="bg-surface-alt w-full focus-visible:bg-surface-alt border-b rounded-t-md focus-visible:outline-0 p-2 rounded">
        <option value="" selected disabled hidden>Recomendación</option>
        <option v-for="rating in ratings" :key="rating" :value="rating">{{ rating }}</option>
      </select>
    </div>
    <section class="flex justify-center gap-4 pt-4 flex-wrap">
      <button type="submit" class="bg-primary p-2 text-surface w-full rounded-md hover:brightness-95" >Buscar</button>
      <button type="reset" class="bg-info p-2 text-surface w-full rounded-md hover:brightness-95">Limpiar Filtros</button>
    </section>
  </form>
</template>