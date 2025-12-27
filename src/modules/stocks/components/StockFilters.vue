<script setup lang="ts">
import Input from '@/modules/shared/components/form/Input.vue';
import { ref } from 'vue';
import { useStockFilters } from '../hooks/useStockFilters.hook';


const { setFilters, clearFilters, stocksQuery } = useStockFilters();

const formState = ref({
  symbol: stocksQuery.value.symbol || '',
  company: stocksQuery.value.company || '',
  action: stocksQuery.value.action || '',
});


function handleSubmit() {
  const newQuery: Record<string, string> = {};
  if (formState.value.symbol) {
    newQuery.symbol = formState.value.symbol;
  }
  if (formState.value.company) {
    newQuery.company = formState.value.company;
  }
  setFilters(newQuery);
}

function handleReset() {
  formState.value = {
    symbol: '',
    company: '',
    action: '',
  };
  clearFilters();
}

</script>

<template>
  <form @submit.prevent="handleSubmit" @reset.prevent="handleReset">
    <div class="flex flex-col items-start">
      <label for="search-by-symbol" class="text-text-secondary">Buscar por Ticket</label>
      <Input v-model="formState.symbol" id="search-by-symbol" class="bg-surface-alt focus-visible:bg-surface-alt" />
    </div>
    <div class="flex flex-col items-start">
      <label for="search-by-company" class="text-text-secondary">Buscar por Compañía</label>
      <Input v-model="formState.company" id="search-by-company" class="bg-surface-alt focus-visible:bg-surface-alt" />
    </div>
    <div class="flex flex-col items-start">
      <label for="search-by-action" class="text-text-secondary">Buscar por Recomendación</label>
      <select id="search-by-action" class="bg-surface-alt focus-visible:bg-surface-alt border-b rounded-t-md focus-visible:outline-0 p-2 rounded">
        <option>Comprar</option>
        <option>Vender</option>
        <option>Mantener</option>
      </select>
    </div>
    <button type="submit">Buscar</button>
    <button type="reset">Limpiar Filtros</button>
  </form>
</template>